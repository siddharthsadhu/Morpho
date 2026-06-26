export type NormalizedJob = {
  id: string;
  source: string;
  title: string;
  company: string;
  location: string | null;
  description: string;
  url: string;
  source_url: string;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string | null;
  job_type: string | null;
  tags: string[];
  published_at: string | null;
};
