# Database Design

## Entity Relationship Diagram

```mermaid
erDiagram
    PROFILES {
        uuid id PK
        text full_name
        text email
        text phone
        text location
        text current_title
        text experience_level
        int years_experience
        text[] skills
        text[] industries
        jsonb work_experience
        jsonb education
        text[] job_titles_seeking
        text remote_preference
        text[] preferred_locations
        text salary_expectation
        text cover_letter_tone
        text linkedin_url
        text portfolio_url
        text work_authorization
        text resume_pdf_url
        text linkedin_context_id
        boolean linkedin_connected
        boolean is_complete
        timestamptz created_at
        timestamptz updated_at
    }
    
    AGENT_RUNS {
        uuid id PK
        uuid user_id FK
        text status
        text job_title_searched
        text location_searched
        int jobs_found
        timestamptz started_at
        timestamptz completed_at
    }
    
    AGENT_LOGS {
        uuid id PK
        uuid run_id FK
        uuid user_id FK
        text message
        text level
        uuid job_id FK
        timestamptz created_at
    }
    
    JOBS {
        uuid id PK
        uuid run_id FK
        uuid user_id FK
        text source
        text source_url
        text external_apply_url
        text title
        text company
        text location
        text salary
        text job_type
        text about_role
        text[] responsibilities
        text[] requirements
        text[] nice_to_have
        text[] benefits
        text about_company
        int match_score
        text match_reason
        text[] matched_skills
        text[] missing_skills
        text cover_letter
        text tailored_resume_url
        int tailored_match_score
        boolean is_tailored
        jsonb company_research
        timestamptz found_at
    }
    
    APPLICATIONS {
        uuid id PK
        uuid user_id FK
        uuid job_id FK
        text status
        text cover_letter
        text notes
        timestamptz applied_at
        timestamptz updated_at
    }
    
    APPLICATION_EVENTS {
        uuid id PK
        uuid application_id FK
        text event_type
        jsonb event_data
        timestamptz created_at
    }
    
    NOTIFICATIONS {
        uuid id PK
        uuid user_id FK
        text type
        text title
        text message
        text link
        boolean is_read
        timestamptz created_at
    }
    
    PROFILES ||--o{ AGENT_RUNS : "user_id"
    PROFILES ||--o{ JOBS : "user_id"
    PROFILES ||--o{ APPLICATIONS : "user_id"
    PROFILES ||--o{ NOTIFICATIONS : "user_id"
    AGENT_RUNS ||--o{ JOBS : "run_id"
    AGENT_RUNS ||--o{ AGENT_LOGS : "run_id"
    JOBS ||--o{ AGENT_LOGS : "job_id"
    JOBS ||--o{ APPLICATIONS : "job_id"
    APPLICATIONS ||--o{ APPLICATION_EVENTS : "application_id"
```

## Tables

### profiles
Stores user profile information including skills, experience, education, and preferences.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | uuid | PK, references auth.users(id) | |
| full_name | text | | |
| email | text | | |
| phone | text | | |
| location | text | | |
| current_title | text | | |
| experience_level | text | | Junior, Mid-Level, Senior, Lead, Manager, Director, Executive |
| years_experience | integer | | |
| skills | text[] | | |
| industries | text[] | | |
| work_experience | jsonb | | Array of {company, title, start_date, end_date, is_current, responsibilities} |
| education | jsonb | | {degree, field, institution, graduation_year} |
| job_titles_seeking | text[] | | |
| remote_preference | text | | Any, Remote Only, Hybrid, On-site |
| resume_pdf_url | text | | Storage path in resumes bucket |
| is_complete | boolean | | Calculated from field completeness |

### agent_runs
Tracks each job search execution.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | uuid | PK | |
| user_id | uuid | FK → profiles.id | |
| status | text | | running, completed, failed |
| job_title_searched | text | | |
| location_searched | text | | |
| jobs_found | integer | | |
| started_at | timestamptz | | |
| completed_at | timestamptz | | |

### jobs
Stores job listings with AI-generated match scores and research.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | uuid | PK | |
| run_id | uuid | FK → agent_runs.id | |
| user_id | uuid | FK → profiles.id | |
| source | text | | search, url |
| title | text | | |
| company | text | | |
| location | text | | |
| salary | text | | Formatted string |
| job_type | text | | fulltime, parttime, contract, internship |
| match_score | integer | | 0-100 |
| match_reason | text | | |
| matched_skills | text[] | | |
| missing_skills | text[] | | |
| company_research | jsonb | | {companyOverview, techStack, culture, ...} |
| found_at | timestamptz | | |

### applications
Tracks user applications to jobs.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | uuid | PK | |
| user_id | uuid | FK → profiles.id | |
| job_id | uuid | FK → jobs.id | |
| status | text | | applied, interview, offer, rejected |
| cover_letter | text | | |
| notes | text | | |
| applied_at | timestamptz | | |
| updated_at | timestamptz | | |

### application_events
Audit log for application status changes.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | uuid | PK | |
| application_id | uuid | FK → applications.id | |
| event_type | text | | status_change, note_added |
| event_data | jsonb | | |
| created_at | timestamptz | | |

### notifications
User notifications for job matches, research, and updates.

| Column | Type | Constraints | Notes |
|--------|------|-------------|-------|
| id | uuid | PK | |
| user_id | uuid | FK → profiles.id | |
| type | text | | job_found, company_researched, application_update, info |
| title | text | | |
| message | text | | |
| link | text | | |
| is_read | boolean | Default: false | |
| created_at | timestamptz | | |

## Indexes

- `jobs_user_id_idx` on `jobs(user_id)` — primary access pattern
- `jobs_found_at_idx` on `jobs(found_at)` — sorting and time-based queries
- `jobs_match_score_idx` on `jobs(match_score)` — filtering by score
- `notifications_user_id_idx` on `notifications(user_id, is_read, created_at)` — notification queries
- `applications_user_id_idx` on `applications(user_id)` — user's applications

## Row Level Security (RLS)

All tables have RLS enabled with policies scoping access to `user_id = auth.uid()`.

Storage bucket `resumes` has path-based RLS:
- Files stored at `{user_id}/resume.pdf`
- SELECT policy: `auth.uid()::text = (string_to_array(key, '/'))[1]`
- INSERT/UPDATE/DELETE: Same path check
