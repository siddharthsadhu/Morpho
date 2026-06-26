-- Add stored classification columns for DB-level filtering
ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS work_mode text;
ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS level text;

-- Index for efficient filtering
CREATE INDEX IF NOT EXISTS idx_jobs_work_mode ON public.jobs(work_mode);
CREATE INDEX IF NOT EXISTS idx_jobs_level ON public.jobs(level);
CREATE INDEX IF NOT EXISTS idx_jobs_job_type ON public.jobs(job_type);

-- Composite index for common filter combinations
CREATE INDEX IF NOT EXISTS idx_jobs_user_work_mode ON public.jobs(user_id, work_mode);
CREATE INDEX IF NOT EXISTS idx_jobs_user_level ON public.jobs(user_id, level);
CREATE INDEX IF NOT EXISTS idx_jobs_user_job_type ON public.jobs(user_id, job_type);
