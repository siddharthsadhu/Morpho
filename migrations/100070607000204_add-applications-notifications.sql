-- Applications table
CREATE TABLE public.applications (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid REFERENCES auth.users(id) NOT NULL,
  job_id          uuid REFERENCES public.jobs(id),
  status          text NOT NULL DEFAULT 'applied',
  cover_letter    text,
  applied_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  notes           text,
  CONSTRAINT unique_user_job UNIQUE(user_id, job_id)
);

CREATE TABLE public.application_events (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id  uuid REFERENCES public.applications(id) NOT NULL,
  event_type      text NOT NULL,
  event_data      jsonb,
  created_at      timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.application_events ENABLE ROW LEVEL SECURITY;

-- Applications RLS
CREATE POLICY "applications_select_own"
  ON public.applications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "applications_insert_own"
  ON public.applications FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "applications_update_own"
  ON public.applications FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "applications_delete_own"
  ON public.applications FOR DELETE
  USING (auth.uid() = user_id);

-- Application Events RLS
CREATE POLICY "application_events_select_own"
  ON public.application_events FOR SELECT
  USING (auth.uid() IN (
    SELECT user_id FROM public.applications WHERE id = application_id
  ));

CREATE POLICY "application_events_insert_own"
  ON public.application_events FOR INSERT
  WITH CHECK (auth.uid() IN (
    SELECT user_id FROM public.applications WHERE id = application_id
  ));

-- Applications indexes
CREATE INDEX idx_applications_user_id ON public.applications(user_id);
CREATE INDEX idx_applications_status ON public.applications(status);
CREATE INDEX idx_applications_user_status ON public.applications(user_id, status);
CREATE INDEX idx_application_events_application_id ON public.application_events(application_id);

-- Auto-update updated_at
CREATE TRIGGER on_application_updated
  BEFORE UPDATE ON public.applications
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Notifications table
CREATE TABLE public.notifications (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid REFERENCES auth.users(id) NOT NULL,
  type            text NOT NULL DEFAULT 'info',
  title           text NOT NULL,
  message         text,
  link            text,
  is_read         boolean DEFAULT false,
  created_at      timestamptz DEFAULT now()
);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "notifications_select_own"
  ON public.notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "notifications_insert_own"
  ON public.notifications FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "notifications_update_own"
  ON public.notifications FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "notifications_delete_own"
  ON public.notifications FOR DELETE
  USING (auth.uid() = user_id);

CREATE INDEX idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX idx_notifications_unread ON public.notifications(user_id, is_read);
CREATE INDEX idx_notifications_created_at ON public.notifications(user_id, created_at DESC);

-- Additional jobs indexes (safe IF NOT EXISTS)
CREATE INDEX IF NOT EXISTS idx_jobs_user_id ON public.jobs(user_id);
CREATE INDEX IF NOT EXISTS idx_jobs_match_score ON public.jobs(match_score DESC NULLS LAST);
CREATE INDEX IF NOT EXISTS idx_jobs_found_at ON public.jobs(found_at DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_user_match ON public.jobs(user_id, match_score DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_user_found ON public.jobs(user_id, found_at DESC);

-- Profiles indexes
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

-- Agent runs indexes
CREATE INDEX IF NOT EXISTS idx_agent_runs_user_id ON public.agent_runs(user_id);
CREATE INDEX IF NOT EXISTS idx_agent_runs_status ON public.agent_runs(status);

-- Agent logs indexes
CREATE INDEX IF NOT EXISTS idx_agent_logs_run_id ON public.agent_logs(run_id);
CREATE INDEX IF NOT EXISTS idx_agent_logs_user_id ON public.agent_logs(user_id);
