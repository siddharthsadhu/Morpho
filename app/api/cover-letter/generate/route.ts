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

    const toneInstruction = tone === "formal"
      ? "Use formal, professional language."
      : tone === "enthusiastic"
        ? "Write with genuine enthusiasm and energy."
        : "Use natural, conversational language that feels authentic.";

    const prompt = `You are a professional career coach writing a tailored cover letter.
    
ROLE: ${job.title ?? "Unknown"}
COMPANY: ${job.company ?? "Unknown"}
JOB DESCRIPTION: ${job.about_role ?? ""}
REQUIREMENTS: ${(job.requirements ?? []).join(", ")}
MATCHED SKILLS: ${(job.matched_skills ?? []).join(", ")}
MISSING SKILLS: ${(job.missing_skills ?? []).join(", ")}

CANDIDATE NAME: ${profile.full_name ?? "Candidate"}
CURRENT TITLE: ${profile.current_title ?? "Professional"}
SKILLS: ${(profile.skills ?? []).join(", ")}
EXPERIENCE: ${JSON.stringify(profile.work_experience ?? [])}

Write a professional cover letter that:
1. Opens with a strong hook connecting the candidate's experience to this specific role
2. Highlights 2-3 key achievements or skills that match the job requirements
3. Addresses the company's mission or products (from the job description)
4. Closes with a confident call to action
5. Is 250-350 words
6. ${toneInstruction}

Return ONLY the cover letter text, no preamble or explanation.`;

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: "You are a professional career coach. Write compelling, personalized cover letters. Return only the letter text." },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 600,
    });

    const coverLetter = response.choices[0]?.message?.content?.trim();

    if (!coverLetter) {
      return NextResponse.json({ success: false, error: "Failed to generate cover letter" }, { status: 500 });
    }

    // Save cover letter to job
    await insforge.database
      .from("jobs")
      .update({ cover_letter: coverLetter })
      .eq("id", jobId)
      .eq("user_id", user.id);

    return NextResponse.json({ success: true, data: { coverLetter } });
  } catch (error) {
    console.error("[api/cover-letter]", error);
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
