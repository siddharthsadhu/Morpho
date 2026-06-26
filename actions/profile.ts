"use server";

import { revalidatePath } from "next/cache";
import OpenAI from "openai";
// Import from lib directly to avoid pdf-parse's index.js debug mode, which reads
// a test file on every require() call and crashes when module.parent is null
// (always the case under Next.js/Turbopack).
// eslint-disable-next-line @typescript-eslint/no-require-imports
const pdfParse = require("pdf-parse/lib/pdf-parse.js") as (
  buf: Buffer,
) => Promise<{ text: string }>;

import { requireUser } from "@/lib/auth";
import { createInsforgeServer } from "@/lib/insforge-server";
import { trackPostHogEvent } from "@/lib/posthog-server";
import { calculateCompletion } from "@/lib/profile-utils";
import type { Education, WorkExperience } from "@/types";

type WorkExperienceEntry = {
  company: string;
  title: string;
  start_date: string;
  end_date: string;
  is_current: boolean;
  responsibilities: string;
};

type ProfileFormData = {
  fullName: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  portfolioUrl: string;
  workAuth: string;
  currentTitle: string;
  experienceLevel: string;
  yearsExperience: string;
  skills: string[];
  industries: string[];
  workEntries: WorkExperienceEntry[];
  degree: string;
  fieldOfStudy: string;
  institution: string;
  graduationYear: string;
  jobTitlesSeeking: string[];
  remotePreference: string;
  salaryExpectation: string;
  preferredLocations: string[];
  coverLetterTone: string;
};

export async function saveProfile(
  data: ProfileFormData,
): Promise<{ success: boolean; error?: string }> {
  // requireUser must be outside try/catch — redirect() throws NEXT_REDIRECT
  // which would otherwise be caught and swallowed as a generic error.
  const user = await requireUser();

  try {
    const insforge = await createInsforgeServer();

    const education: Education = {
      degree: data.degree || null,
      field: data.fieldOfStudy || null,
      institution: data.institution || null,
      graduation_year: data.graduationYear || null,
    };

    const parsed = parseInt(data.yearsExperience, 10);
    const yearsExperience =
      data.yearsExperience && !isNaN(parsed) ? parsed : null;

    const workExperience: WorkExperience[] = data.workEntries.map((e) => ({
      company: e.company,
      title: e.title,
      start_date: e.start_date,
      end_date: e.is_current ? null : e.end_date || null,
      is_current: e.is_current,
      responsibilities: e.responsibilities,
    }));

    const { data: existing } = await insforge.database
      .from("profiles")
      .select("is_complete")
      .eq("id", user.id)
      .maybeSingle<{ is_complete: boolean }>();

    const { isComplete } = calculateCompletion({
      full_name: data.fullName || null,
      phone: data.phone || null,
      location: data.location || null,
      current_title: data.currentTitle || null,
      experience_level: data.experienceLevel || null,
      years_experience: yearsExperience,
      skills: data.skills,
      work_experience: workExperience,
      education,
    });

    const { data: updated, error } = await insforge.database
      .from("profiles")
      .update({
        full_name: data.fullName || null,
        phone: data.phone || null,
        location: data.location || null,
        linkedin_url: data.linkedinUrl || null,
        portfolio_url: data.portfolioUrl || null,
        work_authorization: data.workAuth || null,
        current_title: data.currentTitle || null,
        experience_level: data.experienceLevel || null,
        years_experience: yearsExperience,
        skills: data.skills,
        industries: data.industries,
        work_experience: workExperience,
        education,
        job_titles_seeking: data.jobTitlesSeeking,
        remote_preference: data.remotePreference || null,
        salary_expectation: data.salaryExpectation || null,
        preferred_locations: data.preferredLocations,
        cover_letter_tone: data.coverLetterTone || null,
        is_complete: isComplete,
      })
      .eq("id", user.id)
      .select("id")
      .maybeSingle<{ id: string }>();

    if (error) {
      console.error("[actions/profile] saveProfile", error);
      return { success: false, error: "Failed to save profile" };
    }

    if (!updated) {
      console.error("[actions/profile] saveProfile no row matched for user", user.id);
      return { success: false, error: "Profile not found. Please sign out and sign in again." };
    }

    if (isComplete && !existing?.is_complete) {
      await trackPostHogEvent({
        event: "profile_completed",
        properties: { userId: user.id },
      });
    }

    revalidatePath("/profile");
    return { success: true };
  } catch (error) {
    console.error("[actions/profile] saveProfile", error);
    return { success: false, error: "Failed to save profile" };
  }
}

export async function uploadResume(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  // requireUser must be outside try/catch — redirect() throws NEXT_REDIRECT
  // which would otherwise be caught and swallowed as a generic error.
  const user = await requireUser();

  try {
    const insforge = await createInsforgeServer();

    const file = formData.get("resume");
    if (!(file instanceof File)) {
      return { success: false, error: "No file provided" };
    }
    if (file.type !== "application/pdf") {
      return { success: false, error: "File must be a PDF" };
    }
    if (file.size > 2 * 1024 * 1024) {
      return { success: false, error: "File must be under 2MB" };
    }

    const path = `${user.id}/resume.pdf`;

    // SDK has no upsert option — remove existing file first, then upload fresh
    await insforge.storage.from("resumes").remove(path);

    const { error: uploadError } = await insforge.storage
      .from("resumes")
      .upload(path, file);

    if (uploadError) {
      console.error("[actions/profile] uploadResume storage", uploadError);
      return { success: false, error: "Failed to upload resume" };
    }

    // Store the storage path, not a public URL — bucket is private.
    // Download happens via /api/resume/download which authenticates server-side.
    const { error: dbError } = await insforge.database
      .from("profiles")
      .update({ resume_pdf_url: path })
      .eq("id", user.id);

    if (dbError) {
      console.error("[actions/profile] uploadResume db", dbError);
      return { success: false, error: "Failed to save resume URL" };
    }

    revalidatePath("/profile");
    return { success: true };
  } catch (error) {
    console.error("[actions/profile] uploadResume", error);
    return { success: false, error: "Failed to upload resume" };
  }
}

export type ExtractedProfile = {
  full_name: string | null;
  phone: string | null;
  location: string | null;
  current_title: string | null;
  experience_level: string | null;
  years_experience: number | null;
  skills: string[];
  industries: string[];
  work_experience: WorkExperience[];
  education: Education;
  job_titles_seeking: string[];
  linkedin_url: string | null;
  portfolio_url: string | null;
};

export async function extractProfile(): Promise<{
  success: boolean;
  data?: ExtractedProfile;
  error?: string;
}> {
  const user = await requireUser();

  try {
    const insforge = await createInsforgeServer();

    const { data: fileData, error: downloadError } = await insforge.storage
      .from("resumes")
      .download(`${user.id}/resume.pdf`);

    if (downloadError || !fileData) {
      return {
        success: false,
        error: "No resume found. Please upload your resume first.",
      };
    }

    const arrayBuffer = await fileData.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const pdfData = await pdfParse(buffer);
    const extractedText = pdfData.text;

    if (!extractedText || extractedText.trim().length < 50) {
      return {
        success: false,
        error:
          "Could not extract text from this PDF. Please try a different file.",
      };
    }

    const openai = new OpenAI({
      apiKey: process.env.GEMINI_API_KEY!,
      baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
    });

    // Retry with exponential backoff for rate limits
    let lastError: Error | null = null;
    let extracted: ExtractedProfile | null = null;

    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        if (attempt > 0) {
          const delay = Math.min(1000 * Math.pow(2, attempt), 8000);
          await new Promise((resolve) => setTimeout(resolve, delay));
        }

        const response = await openai.chat.completions.create({
          model: "gemini-2.5-pro",
          response_format: { type: "json_object" },
          temperature: 0.1,
          max_tokens: 4000,
          messages: [
            {
              role: "system",
              content:
                "You are an expert resume parser with 15 years of HR tech experience. Extract structured profile data from resumes with high precision.",
            },
            {
              role: "user",
              content: `Extract profile data from this resume and return ONLY valid JSON. Follow these rules strictly:

FULL NAME:
- Extract the person's full legal name as shown at the top of the resume.
- If multiple names appear, use the first/boldest one.

PHONE:
- Extract phone number in standard format. Include country code if visible.
- Set to null only if absolutely no phone number appears anywhere.

LOCATION:
- Extract city, state/province, and country as a single string.
- Example: "San Francisco, CA" or "Bangalore, India"

CURRENT TITLE:
- Look at the LATEST/MOST RECENT job title from the work experience section.
- If no work experience, look at the summary line or header.
- Be specific: "Senior Frontend Engineer" not just "Engineer"

EXPERIENCE LEVEL:
- Pick exactly one: Junior | Mid-Level | Senior | Lead | Manager | Director | Executive
- Students/interns/trainees → Junior
- 0-2 years → Junior
- 3-5 years → Mid-Level
- 6-9 years → Senior
- 10+ years or "Lead" or "Head of" in title → Lead or Manager
- VP, Director, C-level → Director or Executive

YEARS OF EXPERIENCE:
- Calculate precisely from work experience start/end dates.
- Sum up all work periods (exclude gaps of 6+ months).
- Round to the nearest whole number.
- If no work experience or dates, estimate from earliest start to present.

SKILLS:
- Extract EVERY technical skill mentioned ANYWHERE in the resume.
- Include: programming languages, frameworks, libraries, tools, platforms, databases, cloud services, design tools, methodologies, soft skills.
- Do NOT include general words like "teamwork" or "leadership" unless they appear in a skills section.
- Deduplicate (same skill shouldn't appear twice).
- Sort by relevance (most prominent skills first).

INDUSTRIES:
- Infer from company names, project descriptions, and technologies used.
- Examples: EdTech, FinTech, Healthcare, SaaS, E-commerce, AI/ML, DevOps, Cybersecurity, Gaming, Enterprise
- Suggest 2-4 industries at most.

WORK EXPERIENCE:
- Extract EVERY work experience entry completely.
- For each entry: company name, job title, start date (month year), end date (month year or null if current), is_current boolean, responsibilities (full description).
- Preserve the exact wording from the resume for responsibilities.

EDUCATION:
- If MULTIPLE education entries exist, pick the HIGHEST level.
- Example priority: PhD > Masters > Bachelors/B.Tech > Diploma > High School.
- Extract degree name, field of study, institution name, graduation year.
- Ignore secondary/high school if higher education exists.

JOB TITLES SEEKING:
- If explicitly stated in the resume objective/summary, use those.
- If not stated, suggest 2-3 relevant titles based on skills and experience.
- Example: ["Senior Frontend Engineer", "Full Stack Developer", "UI Engineer"]

LINKEDIN URL:
- Look for linkedin.com/in/... URLs specifically.
- If only the word "LinkedIn" appears without a URL, set to null.

PORTFOLIO URL:
- Look for github.com/... , portfolio URLs, personal websites.
- If only "github" appears without a URL, set to null.

Return JSON with this exact shape:
{
  "full_name": string | null,
  "phone": string | null,
  "location": string | null,
  "current_title": string | null,
  "experience_level": "Junior"|"Mid-Level"|"Senior"|"Lead"|"Manager"|"Director"|"Executive"|null,
  "years_experience": number | null,
  "skills": string[],
  "industries": string[],
  "work_experience": [{ "company": string, "title": string, "start_date": string, "end_date": string|null, "is_current": boolean, "responsibilities": string }],
  "education": { "degree": string|null, "field": string|null, "institution": string|null, "graduation_year": string|null },
  "job_titles_seeking": string[],
  "linkedin_url": string|null,
  "portfolio_url": string|null
}

Resume text:
${extractedText.slice(0, 8000)}`,
            },
          ],
        });

        const raw = response.choices[0].message.content;
        if (!raw) {
          throw new Error("AI returned an empty response.");
        }

        extracted = JSON.parse(raw) as ExtractedProfile;

        // Validate the response has the expected structure
        if (!extracted || typeof extracted !== "object") {
          throw new Error("AI returned invalid JSON structure.");
        }

        // Ensure arrays are arrays
        if (!Array.isArray(extracted.skills)) extracted.skills = [];
        if (!Array.isArray(extracted.industries)) extracted.industries = [];
        if (!Array.isArray(extracted.job_titles_seeking)) extracted.job_titles_seeking = [];
        if (!Array.isArray(extracted.work_experience)) extracted.work_experience = [];
        if (!extracted.education || typeof extracted.education !== "object") {
          extracted.education = { degree: null, field: null, institution: null, graduation_year: null };
        }

        // Success — break out of retry loop
        break;
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));

        // Detect quota-exhaustion (Gemini free tier) or rate-limit errors
        const isQuotaError =
          (typeof error === "object" && error !== null && "status" in error && (error as Record<string, unknown>).status === 429) ||
          lastError.message.includes("quota") ||
          lastError.message.includes("RESOURCE_EXHAUSTED") ||
          lastError.message.includes("free_tier") ||
          lastError.message.includes("exceeded your current quota");

        const isRetryable =
          lastError.message.includes("429") ||
          lastError.message.includes("Too Many Requests") ||
          lastError.message.includes("rate_limit") ||
          lastError.message.includes("timeout") ||
          lastError.message.includes("empty response") ||
          lastError.message.includes("invalid JSON") ||
          lastError.message.includes("Unexpected") ||
          lastError.message.includes("JSON") ||
          lastError.message.includes("position");

        // Quota errors are permanent — don't retry, show actionable message
        if (isQuotaError) {
          console.error(
            "[actions/profile] AI quota exceeded. The Gemini API free tier has been exhausted.",
            lastError,
          );
          return {
            success: false,
            error:
              "Profile extraction is unavailable because the AI service quota has been exceeded. " +
              "Please add a billing account at https://console.cloud.google.com/apis/credentials " +
              "or try again later (quotas reset daily).",
          };
        }

        if (isRetryable && attempt < 2) {
          console.warn(
            `[actions/profile] AI extraction attempt ${attempt + 1} failed, retrying...`,
          );
          continue;
        }

        // Not retryable or exhausted retries
        console.error("[actions/profile] extraction failed after retries", lastError);
        return {
          success: false,
          error:
            lastError.message === "AI returned an empty response."
              ? "The AI could not read your resume. Try uploading it again."
              : lastError.message.includes("invalid JSON")
                ? "The AI returned an unexpected format. Try again."
                : `Profile extraction failed: ${lastError.message}`,
        };
      }
    }

    if (!extracted) {
      return { success: false, error: "Failed to extract profile after multiple attempts." };
    }

    return { success: true, data: extracted };
  } catch (error) {
    console.error("[actions/profile] extractProfile", error);
    return { success: false, error: "Failed to extract profile from resume." };
  }
}
