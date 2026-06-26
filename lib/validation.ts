import { z } from "zod";

export const ProfileSchema = z.object({
  full_name: z.string().min(1, "Full name is required").max(100),
  phone: z.string().max(20).optional().nullable(),
  location: z.string().max(100).optional().nullable(),
  current_title: z.string().max(200).optional().nullable(),
  experience_level: z.enum(["Junior", "Mid-Level", "Senior", "Lead", "Manager", "Director", "Executive"]).optional().nullable(),
  years_experience: z.number().int().min(0).max(50).optional().nullable(),
  skills: z.array(z.string().max(50)).max(50).default([]),
  industries: z.array(z.string().max(50)).max(20).default([]),
  linkedin_url: z.string().url("Invalid LinkedIn URL").optional().nullable().or(z.literal("")),
  portfolio_url: z.string().url("Invalid portfolio URL").optional().nullable().or(z.literal("")),
  work_authorization: z.enum(["Citizen", "Permanent Resident", "Work Visa (H1B)", "Work Visa (Other)", "Student Visa (OPT/CPT)", "Requires Sponsorship"]).optional().nullable(),
  remote_preference: z.enum(["Any", "Remote Only", "Hybrid", "On-site"]).optional().nullable(),
  salary_expectation: z.string().max(100).optional().nullable(),
  cover_letter_tone: z.enum(["Professional", "Conversational", "Enthusiastic", "Concise"]).optional().nullable(),
  job_titles_seeking: z.array(z.string().max(100)).max(20).default([]),
  preferred_locations: z.array(z.string().max(100)).max(10).default([]),
});

export const ApplicationCreateSchema = z.object({
  job_id: z.string().uuid("Invalid job ID"),
});

export const ApplicationUpdateSchema = z.object({
  status: z.enum(["applied", "interview", "offer", "rejected"]).optional(),
  notes: z.string().max(5000).optional().nullable(),
  cover_letter: z.string().max(10000).optional().nullable(),
});

export const JobSearchSchema = z.object({
  jobTitle: z.string().min(1, "Job title is required").max(200),
  location: z.string().max(200).optional().default(""),
});

export const CoverLetterGenerateSchema = z.object({
  jobId: z.string().uuid("Invalid job ID"),
  tone: z.enum(["professional", "conversational", "enthusiastic", "concise"]).optional().default("professional"),
});

export type ValidatedProfile = z.infer<typeof ProfileSchema>;
export type ValidatedApplicationCreate = z.infer<typeof ApplicationCreateSchema>;
export type ValidatedApplicationUpdate = z.infer<typeof ApplicationUpdateSchema>;
export type ValidatedJobSearch = z.infer<typeof JobSearchSchema>;
export type ValidatedCoverLetterGenerate = z.infer<typeof CoverLetterGenerateSchema>;
