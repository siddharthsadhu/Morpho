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

-- Indexes
CREATE INDEX idx_applications_user_id ON public.applications(user_id);
CREATE INDEX idx_applications_status ON public.applications(status);
CREATE INDEX idx_applications_user_status ON public.applications(user_id, status);
CREATE INDEX idx_application_events_application_id ON public.application_events(application_id);

-- Auto-update updated_at
CREATE TRIGGER on_application_updated
  BEFORE UPDATE ON public.applications
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
