import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { getCurrentUser } from "@/lib/auth";
import { createInsforgeServer } from "@/lib/insforge-server";
import type { Job, Profile } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { jobId, tone } = await req.json();
    if (!jobId) {
      return NextResponse.json({ success: false, error: "jobId is required" }, { status: 400 });
    }

    const insforge = await createInsforgeServer();

    const { data: job, error: jobError } = await insforge.database
      .from("jobs")
      .select("*")
      .eq("id", jobId)
      .eq("user_id", user.id)
      .maybeSingle<Job>();

    if (jobError || !job) {
      return NextResponse.json({ success: false, error: "Job not found" }, { status: 404 });
    }

    const { data: profile, error: profileError } = await insforge.database
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle<Profile>();

    if (profileError || !profile) {
      return NextResponse.json({ success: false, error: "Profile not found" }, { status: 404 });
    }

    const toneInstruction = tone === "professional"
      ? "Formal, professional language."
      : tone === "enthusiastic"
        ? "Genuine enthusiasm and energy."
        : tone === "concise"
          ? "Direct and impactful. Keep paragraphs to 2-3 sentences."
          : "Natural, conversational tone, warm and authentic.";

    const currentDate = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

    const experienceText = Array.isArray(profile.work_experience)
      ? profile.work_experience
          .map((exp: { company?: string; title?: string; start_date?: string; end_date?: string | null; is_current?: boolean; responsibilities?: string }) =>
            `${exp.title ?? ""} @ ${exp.company ?? ""} (${exp.start_date ?? ""} - ${exp.is_current ? "Present" : exp.end_date ?? ""})${exp.responsibilities ? ": " + (typeof exp.responsibilities === "string" ? exp.responsibilities.slice(0, 200) : "") : ""}`,
          )
          .join("\n")
      : "";

    const reducedJobDesc = (job.about_role ?? "").length > 400
      ? (job.about_role ?? "").slice(0, 400) + "..."
      : (job.about_role ?? "");

    const prompt = `Write a full formal business cover letter. Fill in ALL sections with real data from the fields below. Use [brackets] only for genuinely unknown info (hiring manager, street address, ZIP).

JOB: ${job.title ?? "[Job Title]"} @ ${job.company ?? "[Company]"}
DESC: ${reducedJobDesc}
REQS: ${(job.requirements ?? []).join("; ")}

CANDIDATE: ${profile.full_name ?? "[Name]"} | ${profile.current_title ?? "[Title]"} | ${profile.location ?? "[Location]"} | ${profile.phone ?? "[Phone]"}
SKILLS: ${(profile.skills ?? []).join(", ")}
EXPERIENCE:\n${experienceText}

STRUCTURE:
[Name]  [Location/City, State, ZIP]
[Email] | [Phone]
${currentDate}

[Hiring Manager / "Hiring Manager"]
[Company]
[Company Address]

Subject: Application for ${job.title ?? "[Job Title]"} Position

Dear [Name],

Opening: Hook connecting candidate to THIS role. How they heard about it. Why it drew them.

Body 1: 2-3 specific achievements from past work that match job requirements. Reference actual projects and impacts.

Body 2: Why THIS company specifically — its mission, products, culture from the job description. Show genuine research.

Closing: Confident summary of value. Request interview. Thank you.

Kind regards,

[Name]

TONE: ${toneInstruction}
IMPORTANT: Write 350-500 words total. Prioritize completing the CLOSING (Kind regards + name) over longer body paragraphs. If you must shorten, cut body detail but NEVER omit the opening, closing, or signature. Plain text, no markdown. Fill in ${profile.full_name ?? "the candidate's"} real name throughout.`;

    const openai = new OpenAI({
      apiKey: process.env.GEMINI_API_KEY!,
      baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
    });

    const response = await openai.chat.completions.create({
      model: "gemini-2.5-flash",
      messages: [
        { role: "system", content: "You write complete formal business cover letters. Every letter has: sender block → date → recipient block → Subject line → salutation → body paragraphs → formal closing → signature. You fill in real details from the candidate data. You NEVER truncate or omit the closing. You output only plain text, no markdown." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    });

    let coverLetter = response.choices[0]?.message?.content?.trim();

    if (!coverLetter) {
      return NextResponse.json({ success: false, error: "Failed to generate cover letter" }, { status: 500 });
    }

    // Check if the letter has a proper closing — if not, regenerate once
    const hasProperClosing = /(Kind regards|Sincerely|Best regards|Yours truly|Yours sincerely)/i.test(coverLetter);
    if (!hasProperClosing) {
      console.warn("[api/cover-letter] Generated letter appears truncated (no closing), regenerating with tighter constraints.");

      const retryPrompt = `Rewrite this cover letter so it is COMPLETE. It MUST end with "Kind regards,\n\n[Name]". Trim the body paragraphs if needed but NEVER skip the closing.

Cover letter so far (may be cut off):
---
${coverLetter}
---

Rewrite as a complete letter following the same format. If you need to save space, shorten paragraph 2 but keep paragraph 1 (hook) and paragraph 4 (closing + signature) fully intact.

TONE: ${toneInstruction}`;

      const retryResponse = await openai.chat.completions.create({
        model: "gemini-2.5-flash",
        messages: [
          { role: "system", content: "You write complete formal business cover letters. Every letter has all sections including the closing. Never omit the signature block." },
          { role: "user", content: retryPrompt },
        ],
        temperature: 0.5,
        max_tokens: 4000,
      });

      const retryLetter = retryResponse.choices[0]?.message?.content?.trim();
      if (retryLetter) {
        coverLetter = retryLetter;
      }
    }

    // Save cover letter to job
    await insforge.database
      .from("jobs")
      .update({ cover_letter: coverLetter })
      .eq("id", jobId)
      .eq("user_id", user.id);

    // Also save to applications table if an application exists for this job
    const { data: existingApp } = await insforge.database
      .from("applications")
      .select("id")
      .eq("job_id", jobId)
      .eq("user_id", user.id)
      .maybeSingle<{ id: string }>();

    if (existingApp) {
      await insforge.database
        .from("applications")
        .update({ cover_letter: coverLetter })
        .eq("id", existingApp.id)
        .eq("user_id", user.id);
    }

    return NextResponse.json({ success: true, data: { coverLetter } });
  } catch (error) {
    console.error("[api/cover-letter]", error);
    const message = error instanceof Error ? error.message : "Something went wrong generating your cover letter. Please try again.";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
