# Synergy — Database Design Document

> **Student Intelligence, Growth & Early Placement OS**

| Field | Value |
|---|---|
| **Version** | 1.0.0 |
| **Date** | 2026-04-01 |
| **Author** | Database Architecture Team |
| **Status** | Draft — Pending Review |
| **Database Engine** | PostgreSQL 15+ with pgvector extension |
| **ORM** | Prisma (TypeScript) |

---

## 1. Database Overview

### 1.1 Purpose

This document defines the complete relational schema for Synergy — a Campus Intelligence Operating System connecting Students, Faculty, Management, Recruiters, and Administrators into a single verified talent pipeline. The schema is the authoritative blueprint from which PostgreSQL migrations, Prisma models, and seed scripts will be generated.

### 1.2 What the Database Supports

The database is the backbone for:

- **Identity & Access**: Multi-role authentication, JWT sessions, RBAC permissions, account approval workflows
- **Academic Structure**: Institutions, campuses, departments, programs, batches, semesters
- **Student Lifecycle**: Activity submission, journal entries, skill tracking, readiness scoring, career pathing, proof export
- **Verification Pipeline**: Faculty review queues, bulk verification, AI-assisted truth claims, rejection workflows
- **Mentorship**: AI-matched mentor discovery, request lifecycle, messaging
- **Recruiter Intelligence**: Ask-list pipelines, candidate matching, watchlists, shortlists, anonymized discovery
- **Management Analytics**: Cohort health, department scorecards, curriculum gap detection, early warning radar, policy simulation
- **Admin Governance**: User management, moderation queues, bans, appeals, feature flags, system settings
- **AI Model Outputs**: Model registry, inference runs, predictions, recommendations, embeddings
- **Audit & Compliance**: Immutable append-only audit logs, system events, data retention
- **Notifications**: Multi-channel delivery, read states, nudge engine
- **Files & Evidence**: Attachment metadata, evidence hashing, anti-fraud detection

### 1.3 Architectural Philosophy

| Principle | Approach |
|---|---|
| **Transactional Data** | Lives in PostgreSQL — normalized, ACID-compliant, FK-enforced |
| **Analytical Data** | Periodic snapshots stored in PostgreSQL; materialized views for dashboards |
| **Embeddings / Vector Search** | pgvector extension within PostgreSQL (skill vectors, document embeddings) |
| **Cache Layer** | Redis (external) — session cache, notification polling, dashboard aggregation TTLs |
| **File Storage** | MinIO / S3-compatible (external) — only metadata and URLs stored in PostgreSQL |
| **Job Queue** | BullMQ + Redis (external) — AI inference, notification dispatch, report generation |

### 1.4 What Stays External

| Concern | System | Reason |
|---|---|---|
| File blobs | MinIO / S3 | PostgreSQL is not designed for large binary storage |
| Real-time messaging transport | Socket.io + Redis Pub/Sub | WebSocket connections are stateless; messages are persisted in PostgreSQL |
| LLM inference | Ollama | Separate service; only inputs/outputs stored in DB |
| ML model artifacts | Filesystem / S3 | Model weights are not relational data |
| Full-text search (future) | PostgreSQL `tsvector` or Elasticsearch | Start with `tsvector`; migrate to Elasticsearch at scale |

---

## 2. Core Data Model Principles

### 2.1 Normalization

The schema targets **Third Normal Form (3NF)** for all transactional entities. Denormalization is permitted only for:
- Analytics snapshot tables (pre-computed aggregates)
- Materialized views for dashboard rendering
- JSONB columns where the structure is genuinely polymorphic and rarely queried by individual keys

### 2.2 Auditability

Every state-changing operation produces an audit trail. Core tables carry standard audit columns (`created_at`, `updated_at`, `created_by`, `updated_by`). The `audit_logs` table is **append-only** — no UPDATE or DELETE operations are permitted on it.

### 2.3 Immutable Verified Records

Once a verification record is created with status `approved`, it cannot be modified or deleted. This guarantees that the Skill Ledger reflects a tamper-proof history of faculty-verified competence.

### 2.4 Role-Based Access

The schema supports **multi-role users** via a junction table (`user_roles`). A single user can hold multiple roles (e.g., Faculty + Management). Each role maps to a set of permissions via `role_permissions`.

### 2.5 Soft Delete Policy

| Entity Type | Delete Strategy | Rationale |
|---|---|---|
| Users | Soft delete (`deleted_at`) | Preserve audit trail references |
| Activities | Soft delete | May be referenced by verifications, skills |
| Skills / Skill Categories | Soft delete | Referenced by student_skills, activities |
| Verifications | **Never deleted** | Immutable audit trail |
| Audit Logs | **Never deleted** | Compliance requirement (2-year minimum) |
| Notifications | Hard delete after 90 days | Non-critical, high volume |
| Chat Messages | Soft delete | User-facing, may need moderation review |
| Moderation Events | **Never deleted** | Legal/compliance record |
| File Assets | Soft delete | Physical files retained per retention policy |

### 2.6 Historical Tracking

- **Snapshot tables** (`growth_snapshots`, `readiness_snapshots`, `department_metric_snapshots`) capture point-in-time metrics on a scheduled basis (daily/weekly).
- **Versioned records**: Policy rules and system settings use a `version` column; updates create new rows rather than overwriting.

### 2.7 Tenant Strategy

The MVP targets a **single-institution deployment**. The schema includes an `institutions` table and `institution_id` foreign keys on relevant tables to support future multi-institution federation without schema changes.

### 2.8 Privacy Strategy

| Data Class | Treatment |
|---|---|
| PII (name, email, phone) | Encrypted at rest (AES-256 via PostgreSQL pgcrypto or application-level) |
| Passwords | bcrypt hash (cost factor 12); raw password never stored |
| Student profiles for recruiters | Anonymized by default; identity reveal requires student consent |
| Ghost Mode students | Excluded from all recruiter queries via `ghost_mode = true` filter |
| Audit logs | Contain actor IDs but not raw PII; join to users table for display |

### 2.9 Naming Conventions

| Element | Convention | Example |
|---|---|---|
| Tables | `snake_case`, **singular** | `user`, `activity`, `skill` |
| Columns | `snake_case` | `created_at`, `student_id`, `match_score` |
| Primary Keys | `id` (UUID v4) | `id UUID PRIMARY KEY DEFAULT gen_random_uuid()` |
| Foreign Keys | `{referenced_table}_id` | `user_id`, `activity_id` |
| FK Constraint Names | `fk_{table}_{column}` | `fk_activity_student_id` |
| Indexes | `idx_{table}_{columns}` | `idx_user_email` |
| Unique Constraints | `uq_{table}_{columns}` | `uq_user_email` |
| Check Constraints | `ck_{table}_{description}` | `ck_student_skill_proficiency_range` |
| Junction Tables | `{table1}_{table2}` | `user_role`, `activity_tag` |
| Enums (PostgreSQL) | `{domain}_{name}_enum` | `user_status_enum`, `verification_action_enum` |
| Timestamps | `timestamptz` | All time columns use timezone-aware timestamps |

---

## 3. Entity Relationship Diagram

```mermaid
erDiagram
    INSTITUTION ||--o{ CAMPUS : has
    CAMPUS ||--o{ DEPARTMENT : contains
    DEPARTMENT ||--o{ PROGRAM : offers
    PROGRAM ||--o{ BATCH : organizes
    BATCH ||--o{ SEMESTER : spans
    
    USER ||--o{ USER_ROLE : has
    ROLE ||--o{ USER_ROLE : assigned_to
    ROLE ||--o{ ROLE_PERMISSION : grants
    PERMISSION ||--o{ ROLE_PERMISSION : granted_by
    
    USER ||--o| STUDENT_PROFILE : extends
    USER ||--o| FACULTY_PROFILE : extends
    USER ||--o| MANAGEMENT_PROFILE : extends
    USER ||--o| RECRUITER_PROFILE : extends
    USER ||--o| ADMIN_PROFILE : extends
    
    USER ||--o{ ACTIVITY : submits
    ACTIVITY_TYPE ||--o{ ACTIVITY : categorizes
    ACTIVITY ||--o{ ACTIVITY_ATTACHMENT : has
    ACTIVITY ||--o{ ACTIVITY_TAG : tagged_with
    TAG ||--o{ ACTIVITY_TAG : tags
    
    ACTIVITY ||--o{ VERIFICATION : verified_by
    USER ||--o{ VERIFICATION : performs
    
    SKILL_CATEGORY ||--o{ SKILL : contains
    USER ||--o{ STUDENT_SKILL : tracks
    SKILL ||--o{ STUDENT_SKILL : measured
    ACTIVITY ||--o{ ACTIVITY_SKILL : develops
    SKILL ||--o{ ACTIVITY_SKILL : developed_by
    
    USER ||--o{ JOURNAL_ENTRY : writes
    
    USER ||--o{ MENTOR_REQUEST : requests_as_student
    USER ||--o{ MENTOR_REQUEST : receives_as_mentor
    MENTOR_REQUEST ||--o{ CHAT_MESSAGE : contains
    MENTOR_REQUEST ||--o{ MENTORSHIP_FEEDBACK : reviewed_in
    
    USER ||--o{ RECRUITER_ASK : creates
    RECRUITER_ASK ||--o{ CANDIDATE_MATCH : produces
    USER ||--o{ CANDIDATE_MATCH : matched_as
    USER ||--o{ RECRUITER_WATCHLIST_ITEM : watched
    USER ||--o{ RECRUITER_SHORTLIST_ITEM : shortlisted
    
    USER ||--o{ MODERATION_FLAG : flagged_against
    USER ||--o{ MODERATION_ACTION : performed_by
    USER ||--o{ BAN : applied_to
    USER ||--o{ APPEAL : submitted_by
    
    USER ||--o{ NOTIFICATION : receives
    USER ||--o{ AUDIT_LOG : triggers
    USER ||--o{ FILE_ASSET : uploads
    
    USER ||--o{ AI_RECOMMENDATION : targeted_at
    AI_MODEL ||--o{ AI_RUN : executed_as
    AI_RUN ||--o{ AI_PREDICTION : produces
```

---

## 4. Domain-by-Domain Schema Breakdown

### 4.1 Identity and Authentication

**Purpose**: Manage user registration, credentials, sessions, and the account approval workflow.

**Tables**: `user`, `auth_identity`, `session`, `signup_request`

**Key Behaviors**:
- Users register via signup form → enter `pending_approval` state
- Faculty or Admin approves the signup request → user status changes to `approved`
- Login creates a `session` record; JWT tokens are stateless but sessions track revocation
- Supports future OAuth/SSO via `auth_identity` (provider + provider_user_id)

### 4.2 Institutions and Academics

**Purpose**: Model the university hierarchy from institution down to semester.

**Tables**: `institution`, `campus`, `department`, `program`, `batch`, `semester`

**Key Behaviors**:
- Hierarchical: Institution → Campus → Department → Program → Batch → Semester
- Students are enrolled in a batch via `student_enrollment`
- Faculty are assigned to departments via `faculty_profile.department_id`
- Management has department or institution-level scope

### 4.3 Users and Profiles

**Purpose**: Central user identity with role-specific profile extensions.

**Tables**: `user`, `student_profile`, `faculty_profile`, `management_profile`, `recruiter_profile`, `admin_profile`, `user_preference`

**Key Behaviors**:
- One `user` row per person; profile extension tables are 1:1 with the user
- A user can have multiple roles (student who becomes alumni, faculty who is also management)
- Profile extensions carry role-specific fields (student: university_id, year, readiness_score; recruiter: company, designation)
- `user_preference` stores per-user settings (notification preferences, ghost mode, alert mute)

### 4.4 Roles and Permissions

**Purpose**: RBAC with fine-grained permissions.

**Tables**: `role`, `permission`, `user_role`, `role_permission`

**Key Behaviors**:
- Roles: `student`, `faculty`, `management`, `admin`, `recruiter`, `alumni`
- Permissions: `activity.submit`, `activity.verify`, `user.ban`, `report.export`, etc.
- Junction tables support many-to-many between users↔roles and roles↔permissions
- Checked at API middleware level

### 4.5 Skill and Activity Ledger

**Purpose**: Track student activities, link them to skills, and maintain the verified skill ledger.

**Tables**: `activity`, `activity_type`, `activity_attachment`, `activity_skill`, `activity_tag`, `tag`, `skill_category`, `skill`, `student_skill`, `skill_evidence`

**Key Behaviors**:
- Student submits an activity → linked to an `activity_type` and tagged with skills
- After faculty verification, `student_skill` proficiency is recalculated
- `skill_evidence` links a specific `student_skill` entry to the activities that contributed to it
- Skill decay status is computed based on `last_exercised` timestamp

### 4.6 Verification Workflow

**Purpose**: Faculty review pipeline for both account approvals and activity submissions.

**Tables**: `verification`, `verification_comment`, `signup_request`

**Key Behaviors**:
- Each verification is an immutable record: `approved`, `rejected`, or `flagged`
- Multiple verifications can exist per activity (e.g., rejected then resubmitted and approved)
- AI generates a 1-sentence truth claim (`ai_summary`) stored on the verification
- Comments allow faculty to provide detailed feedback

### 4.7 Mentorship

**Purpose**: AI-matched mentor discovery, request lifecycle, and communication.

**Tables**: `mentor_request`, `mentorship_session`, `mentorship_feedback`, `chat_message`

**Key Behaviors**:
- Students browse AI-ranked mentors → send request with intro message
- Mentor accepts/rejects → if accepted, chat channel opens
- Mentorship sessions can be logged for tracking
- Feedback collected from both mentor and mentee

### 4.8 Analytics and Readiness

**Purpose**: Store computed metrics, snapshots, and scoring data for dashboards.

**Tables**: `readiness_snapshot`, `growth_snapshot`, `skill_progress_snapshot`, `department_metric_snapshot`, `cohort_risk_assessment`

**Key Behaviors**:
- Snapshots are append-only, captured on schedule (daily/weekly)
- Readiness scores, growth velocity, grit scores stored per student per period
- Department metrics aggregate verification velocity, shortlist rates
- Cohort risk assessments power the Early Warning Radar

### 4.9 Recruiter Discovery

**Purpose**: Enable recruiters to discover, filter, watch, and shortlist verified talent.

**Tables**: `recruiter_ask`, `recruiter_ask_skill`, `candidate_match`, `recruiter_watchlist`, `recruiter_watchlist_item`, `recruiter_shortlist`, `recruiter_shortlist_item`, `recruiter_search_log`, `identity_reveal_request`

**Key Behaviors**:
- Recruiters create persistent "Asks" with required skills and match thresholds
- System continuously computes matches; alerts recruiter when students cross threshold
- Watchlists and shortlists are recruiter-curated collections
- Identity reveal requires student consent (stored in `identity_reveal_request`)
- All recruiter searches are logged for curriculum gap analysis

### 4.10 Management Tools

**Purpose**: Policy simulation, institutional insights, and intervention tracking.

**Tables**: `policy_rule`, `policy_simulation`, `intervention`, `curriculum_gap_report`

**Key Behaviors**:
- Policy rules define institutional parameters (e.g., "minimum cloud certs required")
- Policy simulations model "what-if" scenarios (Butterfly Effect Simulator)
- Interventions track management actions triggered by Early Warning Radar
- Curriculum gap reports are generated from recruiter demand vs student coverage

### 4.11 Admin and Moderation

**Purpose**: Content moderation, user management, and platform governance.

**Tables**: `moderation_flag`, `moderation_action`, `ban`, `appeal`, `warning`, `feature_flag`, `system_setting`

**Key Behaviors**:
- AI-generated flags (hate speech, PII, duplicate evidence) enter the moderation queue
- Admins review and take action (dismiss, remove content, warn, ban)
- Bans can be temporary or permanent; banned users can submit appeals
- Feature flags control progressive feature rollout
- System settings store global configuration (versioned)

### 4.12 AI Outputs

**Purpose**: Track AI model registry, inference runs, and their outputs.

**Tables**: `ai_model`, `ai_run`, `ai_prediction`, `ai_recommendation`, `embedding_vector`

**Key Behaviors**:
- `ai_model` registers available models (Qwen, MiniLM, BART, XGBoost, toxic-bert)
- Each inference creates an `ai_run` with input hash, latency, status
- Predictions (risk scores, match percentages) link back to the run
- Recommendations (career paths, mentor matches) stored with confidence scores
- `embedding_vector` uses pgvector for similarity search

### 4.13 Notifications

**Purpose**: Multi-type notification delivery with read tracking.

**Tables**: `notification`, `notification_preference`

**Key Behaviors**:
- Types: verification, achievement, nudge, system, recruiter_match, warning
- Notifications are per-user; `is_read` tracks engagement
- `notification_preference` controls per-user opt-in/out by type
- Polling endpoint returns unread count + recent items

### 4.14 Audit and Reporting

**Purpose**: Immutable event log and scheduled report generation.

**Tables**: `audit_log`, `report_export`, `scheduled_report`

**Key Behaviors**:
- Audit logs are **append-only** — no updates or deletes
- Every login, submission, verification, moderation action, role change, and setting change is logged
- Report exports track PDF/CSV generation with download URLs
- Scheduled reports allow management to auto-generate weekly/monthly analytics

### 4.15 Files and Attachments

**Purpose**: Metadata for uploaded evidence, documents, and avatars.

**Tables**: `file_asset`

**Key Behaviors**:
- Files stored in MinIO/S3; only metadata in PostgreSQL
- Fields: filename, mime_type, size_bytes, storage_key, checksum (SHA-256)
- Linked to activities, verifications, signup requests, and user avatars via FKs
- Checksum enables anti-fraud duplicate detection

### 4.16 Configuration and Settings

**Purpose**: Global platform configuration and per-user preferences.

**Tables**: `system_setting`, `feature_flag`, `user_preference`

**Key Behaviors**:
- System settings are versioned (new row per change, `is_active` flag)
- Feature flags control progressive rollout with percentage-based targeting
- User preferences store notification settings, ghost mode, alert mute, UI preferences

---

## 5. Detailed Table Documentation

> Every table below is documented with exact columns, types, constraints, indexes, and behavioral rules. Standard audit columns are included where applicable.

---

### 5.1 Institution & Academic Structure

---

#### Table: `institution`

| Attribute | Value |
|---|---|
| **Purpose** | Root entity representing a university or college |
| **Primary Key** | `id UUID DEFAULT gen_random_uuid()` |
| **Deletion** | Soft delete |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `name` | `VARCHAR(255)` | NO | — | `uq_institution_name` | Institution name |
| `code` | `VARCHAR(50)` | NO | — | `uq_institution_code` | Short code (e.g., "MIT", "IIT-B") |
| `domain` | `VARCHAR(255)` | YES | — | — | Email domain (e.g., "synergy.edu") |
| `logo_url` | `TEXT` | YES | — | — | Logo file URL |
| `address` | `TEXT` | YES | — | — | Physical address |
| `website` | `VARCHAR(512)` | YES | — | — | Institution website |
| `status` | `institution_status_enum` | NO | `'active'` | — | `active`, `inactive`, `suspended` |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Creation timestamp |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Last update timestamp |
| `deleted_at` | `TIMESTAMPTZ` | YES | — | — | Soft delete timestamp |

**Indexes**: `idx_institution_code` (unique), `idx_institution_status`

---

#### Table: `campus`

| Attribute | Value |
|---|---|
| **Purpose** | Physical campus within an institution |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `institution_id → institution.id` |
| **Deletion** | Soft delete; CASCADE restricted by departments |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `institution_id` | `UUID` | NO | — | `fk_campus_institution_id` | Parent institution |
| `name` | `VARCHAR(255)` | NO | — | — | Campus name |
| `code` | `VARCHAR(50)` | NO | — | `uq_campus_institution_code` (composite) | Campus code |
| `location` | `TEXT` | YES | — | — | Campus address |
| `status` | `campus_status_enum` | NO | `'active'` | — | `active`, `inactive` |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |
| `deleted_at` | `TIMESTAMPTZ` | YES | — | — | Soft delete |

**Indexes**: `idx_campus_institution_id`, unique composite `(institution_id, code)`

---

#### Table: `department`

| Attribute | Value |
|---|---|
| **Purpose** | Academic department within a campus |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `campus_id → campus.id`, `institution_id → institution.id` |
| **Deletion** | Soft delete |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `institution_id` | `UUID` | NO | — | FK | Denormalized for query efficiency |
| `campus_id` | `UUID` | NO | — | FK | Parent campus |
| `name` | `VARCHAR(255)` | NO | — | — | Department name (e.g., "Computer Science") |
| `code` | `VARCHAR(50)` | NO | — | `uq_dept_campus_code` | Short code (e.g., "CS") |
| `head_user_id` | `UUID` | YES | — | FK → `user.id` | Department head |
| `status` | `department_status_enum` | NO | `'active'` | — | `active`, `inactive` |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |
| `deleted_at` | `TIMESTAMPTZ` | YES | — | — | Soft delete |

**Indexes**: `idx_department_campus_id`, `idx_department_institution_id`, unique composite `(campus_id, code)`

---

#### Table: `program`

| Attribute | Value |
|---|---|
| **Purpose** | Academic program (e.g., "B.Tech Computer Science", "M.Sc Data Science") |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `department_id → department.id` |
| **Deletion** | Soft delete |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `department_id` | `UUID` | NO | — | FK | Parent department |
| `name` | `VARCHAR(255)` | NO | — | — | Program name |
| `code` | `VARCHAR(50)` | NO | — | — | Program code |
| `degree_type` | `degree_type_enum` | NO | — | — | `undergraduate`, `postgraduate`, `doctoral`, `diploma` |
| `duration_years` | `SMALLINT` | NO | — | `ck_program_duration CHECK (duration_years > 0 AND duration_years <= 8)` | Program duration |
| `status` | `VARCHAR(20)` | NO | `'active'` | — | `active`, `inactive` |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |
| `deleted_at` | `TIMESTAMPTZ` | YES | — | — | Soft delete |

**Indexes**: `idx_program_department_id`, unique composite `(department_id, code)`

---

#### Table: `batch`

| Attribute | Value |
|---|---|
| **Purpose** | Cohort/batch of students admitted to a program in a given year |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `program_id → program.id` |
| **Deletion** | Soft delete |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `program_id` | `UUID` | NO | — | FK | Parent program |
| `name` | `VARCHAR(100)` | NO | — | — | Batch name (e.g., "CS 2023-27") |
| `admission_year` | `SMALLINT` | NO | — | — | Year of admission |
| `expected_graduation_year` | `SMALLINT` | NO | — | — | Expected graduation year |
| `status` | `VARCHAR(20)` | NO | `'active'` | — | `active`, `graduated`, `inactive` |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |

**Indexes**: `idx_batch_program_id`, unique composite `(program_id, admission_year)`

---

#### Table: `semester`

| Attribute | Value |
|---|---|
| **Purpose** | Academic semester within a batch |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `batch_id → batch.id` |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `batch_id` | `UUID` | NO | — | FK | Parent batch |
| `number` | `SMALLINT` | NO | — | `ck_semester_number CHECK (number > 0 AND number <= 16)` | Semester number |
| `name` | `VARCHAR(50)` | NO | — | — | Display name (e.g., "Semester 3") |
| `start_date` | `DATE` | YES | — | — | Semester start |
| `end_date` | `DATE` | YES | — | `ck_semester_dates CHECK (end_date > start_date)` | Semester end |
| `is_current` | `BOOLEAN` | NO | `false` | — | Currently active semester |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

**Indexes**: `idx_semester_batch_id`, unique composite `(batch_id, number)`

---

### 5.2 Identity, Authentication & Access

---

#### Table: `user`

| Attribute | Value |
|---|---|
| **Purpose** | Central identity table for all platform users |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `institution_id → institution.id` |
| **Referenced By** | Nearly every table in the schema |
| **Deletion** | Soft delete (`deleted_at`) |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `institution_id` | `UUID` | YES | — | FK | Owning institution (NULL for super-admins) |
| `email` | `VARCHAR(320)` | NO | — | `uq_user_email` | Unique email address |
| `password_hash` | `VARCHAR(255)` | NO | — | — | bcrypt hash (cost 12) |
| `name` | `VARCHAR(255)` | NO | — | — | Full name |
| `avatar_url` | `TEXT` | YES | — | — | Profile photo URL |
| `avatar_file_id` | `UUID` | YES | — | FK → `file_asset.id` | Avatar file reference |
| `approval_status` | `approval_status_enum` | NO | `'pending_approval'` | — | `pending_approval`, `approved`, `rejected` |
| `status` | `user_status_enum` | NO | `'active'` | — | `active`, `banned`, `suspended`, `inactive` |
| `email_verified` | `BOOLEAN` | NO | `false` | — | Email verification status |
| `last_active_at` | `TIMESTAMPTZ` | YES | — | — | Last activity timestamp |
| `last_login_at` | `TIMESTAMPTZ` | YES | — | — | Last login timestamp |
| `login_count` | `INTEGER` | NO | `0` | — | Total login count |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Registration timestamp |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Last profile update |
| `deleted_at` | `TIMESTAMPTZ` | YES | — | — | Soft delete timestamp |
| `deleted_by` | `UUID` | YES | — | FK → `user.id` | Who deleted this user |

**Indexes**: `uq_user_email` (unique), `idx_user_institution_id`, `idx_user_status`, `idx_user_approval_status`, `idx_user_deleted_at` (partial: WHERE deleted_at IS NULL)

**Notes**: The `user` table does NOT contain role-specific fields. Roles are assigned via `user_role`. Profile-specific data lives in extension tables.

---

#### Table: `auth_identity`

| Attribute | Value |
|---|---|
| **Purpose** | Support multiple auth providers per user (email/password, OAuth, SSO) |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `user_id → user.id` |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `user_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Owning user |
| `provider` | `VARCHAR(50)` | NO | — | — | `email`, `google`, `microsoft`, `saml` |
| `provider_user_id` | `VARCHAR(255)` | NO | — | — | External provider user ID |
| `provider_data` | `JSONB` | YES | — | — | Provider-specific metadata |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

**Indexes**: unique composite `(provider, provider_user_id)`, `idx_auth_identity_user_id`

---

#### Table: `session`

| Attribute | Value |
|---|---|
| **Purpose** | Track active user sessions for token revocation and analytics |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `user_id → user.id` |
| **Deletion** | Hard delete on logout or expiry |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Session identifier |
| `user_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Session owner |
| `refresh_token_hash` | `VARCHAR(255)` | NO | — | — | Hashed refresh token |
| `ip_address` | `INET` | YES | — | — | Client IP |
| `user_agent` | `TEXT` | YES | — | — | Browser/client user agent |
| `expires_at` | `TIMESTAMPTZ` | NO | — | — | Refresh token expiry |
| `is_revoked` | `BOOLEAN` | NO | `false` | — | Manually revoked |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Session start |
| `last_used_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Last token refresh |

**Indexes**: `idx_session_user_id`, `idx_session_expires_at`, partial index `WHERE is_revoked = false AND expires_at > NOW()`

---

#### Table: `role`

| Attribute | Value |
|---|---|
| **Purpose** | Define available roles in the RBAC system |
| **Primary Key** | `id UUID` |
| **Deletion** | Never deleted; deactivated via `is_active` |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `name` | `VARCHAR(50)` | NO | — | `uq_role_name` | `student`, `faculty`, `management`, `admin`, `recruiter`, `alumni` |
| `display_name` | `VARCHAR(100)` | NO | — | — | Human-readable name |
| `description` | `TEXT` | YES | — | — | Role description |
| `is_active` | `BOOLEAN` | NO | `true` | — | Can be assigned |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

**Seed Data**: 6 roles — student, faculty, management, admin, recruiter, alumni

---

#### Table: `permission`

| Attribute | Value |
|---|---|
| **Purpose** | Define granular permissions for RBAC |
| **Primary Key** | `id UUID` |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `code` | `VARCHAR(100)` | NO | — | `uq_permission_code` | `activity.submit`, `activity.verify`, `user.ban`, etc. |
| `display_name` | `VARCHAR(150)` | NO | — | — | Human-readable name |
| `description` | `TEXT` | YES | — | — | What this permission allows |
| `resource` | `VARCHAR(50)` | NO | — | — | Resource category: `activity`, `user`, `report`, etc. |
| `action` | `VARCHAR(50)` | NO | — | — | Action: `create`, `read`, `update`, `delete`, `verify`, `export` |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

**Indexes**: `uq_permission_code` (unique), `idx_permission_resource`

---

#### Table: `user_role`

| Attribute | Value |
|---|---|
| **Purpose** | Junction table: many-to-many between users and roles |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `user_id → user.id`, `role_id → role.id` |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `user_id` | `UUID` | NO | — | FK ON DELETE CASCADE | User |
| `role_id` | `UUID` | NO | — | FK ON DELETE RESTRICT | Role |
| `assigned_by` | `UUID` | YES | — | FK → `user.id` | Who assigned the role |
| `assigned_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When assigned |
| `is_active` | `BOOLEAN` | NO | `true` | — | Currently active |
| `revoked_at` | `TIMESTAMPTZ` | YES | — | — | When revoked (if inactive) |

**Indexes**: unique composite `(user_id, role_id) WHERE is_active = true`, `idx_user_role_user_id`, `idx_user_role_role_id`

---

#### Table: `role_permission`

| Attribute | Value |
|---|---|
| **Purpose** | Junction table: many-to-many between roles and permissions |
| **Primary Key** | `(role_id, permission_id)` composite |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `role_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Role |
| `permission_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Permission |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When granted |

**Indexes**: Primary key covers `(role_id, permission_id)`

---

#### Table: `signup_request`

| Attribute | Value |
|---|---|
| **Purpose** | Track pending account registration requests before user creation |
| **Primary Key** | `id UUID` |
| **Deletion** | Retained for audit; never deleted |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `institution_id` | `UUID` | YES | — | FK → `institution.id` | Target institution |
| `name` | `VARCHAR(255)` | NO | — | — | Applicant name |
| `email` | `VARCHAR(320)` | NO | — | `uq_signup_request_email` | Applicant email |
| `requested_role` | `VARCHAR(50)` | NO | — | — | `student`, `faculty`, `management`, `alumni` |
| `department_name` | `VARCHAR(255)` | YES | — | — | Department (text, resolved later) |
| `university_id` | `VARCHAR(100)` | YES | — | — | Student university ID |
| `employee_id` | `VARCHAR(100)` | YES | — | — | Faculty employee ID |
| `role_title` | `VARCHAR(255)` | YES | — | — | Management role title |
| `graduation_year` | `SMALLINT` | YES | — | — | Alumni graduation year |
| `company` | `VARCHAR(255)` | YES | — | — | Alumni current company |
| `linkedin_url` | `VARCHAR(512)` | YES | — | — | LinkedIn verification |
| `proof_file_id` | `UUID` | YES | — | FK → `file_asset.id` | Uploaded proof document |
| `status` | `signup_status_enum` | NO | `'pending'` | — | `pending`, `approved`, `rejected` |
| `reviewed_by` | `UUID` | YES | — | FK → `user.id` | Reviewer (faculty/admin) |
| `review_note` | `TEXT` | YES | — | — | Rejection reason or note |
| `reviewed_at` | `TIMESTAMPTZ` | YES | — | — | When reviewed |
| `created_user_id` | `UUID` | YES | — | FK → `user.id` | Created user (after approval) |
| `submitted_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Submission timestamp |

**Indexes**: `uq_signup_request_email` (unique), `idx_signup_request_status`, `idx_signup_request_institution_id`

---

### 5.3 User Profile Extensions

---

#### Table: `student_profile`

| Attribute | Value |
|---|---|
| **Purpose** | Student-specific profile data (1:1 with user) |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `user_id → user.id`, `department_id → department.id`, `batch_id → batch.id` |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `user_id` | `UUID` | NO | — | `uq_student_profile_user_id`, FK ON DELETE CASCADE | Owning user |
| `department_id` | `UUID` | YES | — | FK | Student's department |
| `batch_id` | `UUID` | YES | — | FK | Enrolled batch |
| `university_id` | `VARCHAR(100)` | YES | — | — | University enrollment ID |
| `year` | `SMALLINT` | YES | — | `ck_student_year CHECK (year >= 1 AND year <= 8)` | Current year of study |
| `readiness_score` | `NUMERIC(5,2)` | NO | `0.00` | `ck_readiness CHECK (readiness_score >= 0 AND readiness_score <= 100)` | Composite career readiness (0-100) |
| `grit_velocity` | `NUMERIC(5,2)` | NO | `0.00` | `ck_grit CHECK (grit_velocity >= 0 AND grit_velocity <= 100)` | Growth rate metric |
| `trajectory_score` | `NUMERIC(5,2)` | NO | `0.00` | `ck_trajectory CHECK (trajectory_score >= 0 AND trajectory_score <= 100)` | Career trajectory prediction |
| `target_role` | `VARCHAR(255)` | YES | — | — | Desired target role (e.g., "SRE at Cloudflare") |
| `top_percentile` | `SMALLINT` | YES | — | `ck_percentile CHECK (top_percentile >= 1 AND top_percentile <= 100)` | Rank percentile |
| `ghost_mode` | `BOOLEAN` | NO | `false` | — | Excluded from recruiter discovery |
| `muted_alerts` | `BOOLEAN` | NO | `false` | — | Skill decay alerts muted |
| `alert_mute_expiry` | `TIMESTAMPTZ` | YES | — | — | When alert mute auto-expires |
| `profile_completion` | `SMALLINT` | NO | `0` | `ck_completion CHECK (profile_completion >= 0 AND profile_completion <= 100)` | Profile completion percentage |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |

**Indexes**: `uq_student_profile_user_id` (unique), `idx_student_profile_department_id`, `idx_student_profile_batch_id`, `idx_student_profile_ghost_mode` (partial: WHERE ghost_mode = false)

---

#### Table: `faculty_profile`

| Attribute | Value |
|---|---|
| **Purpose** | Faculty-specific profile data (1:1 with user) |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `user_id → user.id`, `department_id → department.id` |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `user_id` | `UUID` | NO | — | `uq_faculty_profile_user_id`, FK ON DELETE CASCADE | Owning user |
| `department_id` | `UUID` | YES | — | FK | Assigned department |
| `employee_id` | `VARCHAR(100)` | YES | — | — | Employee ID |
| `designation` | `VARCHAR(255)` | YES | — | — | Title (e.g., "Associate Professor") |
| `specializations` | `TEXT[]` | YES | — | — | List of specialization areas |
| `is_mentor` | `BOOLEAN` | NO | `false` | — | Available as mentor |
| `mentor_domains` | `TEXT[]` | YES | — | — | Mentoring domain tags |
| `mentor_capacity` | `SMALLINT` | YES | `5` | — | Max active mentees |
| `verification_count` | `INTEGER` | NO | `0` | — | Denormalized: total verifications performed |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |

**Indexes**: `uq_faculty_profile_user_id` (unique), `idx_faculty_profile_department_id`, `idx_faculty_profile_is_mentor` (partial: WHERE is_mentor = true)

---

#### Table: `management_profile`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `user_id` | `UUID` | NO | — | `uq_management_profile_user_id`, FK ON DELETE CASCADE | Owning user |
| `department_id` | `UUID` | YES | — | FK | Scoped department (NULL = institution-wide) |
| `role_title` | `VARCHAR(255)` | YES | — | — | "Dean", "HOD", "Placement Director" |
| `scope_level` | `VARCHAR(50)` | NO | `'department'` | — | `department`, `campus`, `institution` |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |

---

#### Table: `recruiter_profile`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `user_id` | `UUID` | NO | — | `uq_recruiter_profile_user_id`, FK ON DELETE CASCADE | Owning user |
| `company_name` | `VARCHAR(255)` | NO | — | — | Company name |
| `company_website` | `VARCHAR(512)` | YES | — | — | Company website |
| `company_logo_url` | `TEXT` | YES | — | — | Company logo |
| `designation` | `VARCHAR(255)` | YES | — | — | Recruiter's role |
| `industry` | `VARCHAR(100)` | YES | — | — | Industry sector |
| `reach_out_budget` | `INTEGER` | NO | `10` | — | Monthly reach-out limit (anti-spam) |
| `reach_outs_used` | `INTEGER` | NO | `0` | — | Current month reach-outs |
| `budget_reset_at` | `TIMESTAMPTZ` | YES | — | — | When budget resets |
| `is_verified` | `BOOLEAN` | NO | `false` | — | Admin-verified recruiter |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |

---

#### Table: `admin_profile`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `user_id` | `UUID` | NO | — | `uq_admin_profile_user_id`, FK ON DELETE CASCADE | Owning user |
| `admin_level` | `VARCHAR(50)` | NO | `'standard'` | — | `standard`, `super_admin` |
| `can_manage_admins` | `BOOLEAN` | NO | `false` | — | Can create/modify other admins |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |

---

### 5.4 Activity & Skill Ledger

---

#### Table: `activity_type`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `name` | `VARCHAR(100)` | NO | — | `uq_activity_type_name` | "Hackathon", "Certification", "Project", "Internship", "Research", "Workshop", "Club Activity", "Open Source", "Competition" |
| `description` | `TEXT` | YES | — | — | Type description |
| `icon` | `VARCHAR(50)` | YES | — | — | Icon identifier |
| `is_active` | `BOOLEAN` | NO | `true` | — | Available for selection |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

**Seed Data**: Hackathon, Certification, Project, Internship, Research Paper, Workshop, Club Activity, Open Source Contribution, Competition, Conference, Volunteer Work

---

#### Table: `activity`

| Attribute | Value |
|---|---|
| **Purpose** | Student-submitted evidence of skill-building work |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `student_id → user.id`, `activity_type_id → activity_type.id`, `verified_by → user.id` |
| **Deletion** | Soft delete |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `student_id` | `UUID` | NO | — | FK ON DELETE RESTRICT | Submitting student |
| `activity_type_id` | `UUID` | NO | — | FK | Activity category |
| `title` | `VARCHAR(500)` | NO | — | — | Activity title |
| `description` | `TEXT` | NO | — | `ck_description_length CHECK (char_length(description) >= 100)` | Raw description (min 100 chars) |
| `enhanced_description` | `TEXT` | YES | — | — | AI-enhanced professional description |
| `start_date` | `DATE` | NO | — | — | Activity start date |
| `end_date` | `DATE` | YES | — | `ck_activity_dates CHECK (end_date IS NULL OR end_date >= start_date)` | Activity end date |
| `collaborators` | `TEXT[]` | YES | — | — | Collaborator names |
| `evidence_links` | `TEXT[]` | YES | — | — | URLs to external evidence |
| `status` | `activity_status_enum` | NO | `'draft'` | — | `draft`, `pending`, `approved`, `rejected`, `flagged` |
| `verified_by` | `UUID` | YES | — | FK → `user.id` | Faculty who verified |
| `verified_at` | `TIMESTAMPTZ` | YES | — | — | Verification timestamp |
| `rejection_reason` | `TEXT` | YES | — | — | Rejection explanation |
| `evidence_hash` | `VARCHAR(128)` | YES | — | — | SHA-256 hash for anti-fraud detection |
| `ai_summary` | `TEXT` | YES | — | — | AI-generated 1-sentence truth claim |
| `submission_count` | `SMALLINT` | NO | `1` | — | How many times submitted (resubmission tracking) |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |
| `deleted_at` | `TIMESTAMPTZ` | YES | — | — | Soft delete |

**Indexes**: `idx_activity_student_id`, `idx_activity_status`, `idx_activity_type_id`, `idx_activity_verified_by`, `idx_activity_evidence_hash`, composite `(student_id, status)`, partial `WHERE status = 'pending'` for verification queue

---

#### Table: `activity_attachment`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `activity_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Parent activity |
| `file_asset_id` | `UUID` | NO | — | FK → `file_asset.id` | Uploaded file |
| `display_name` | `VARCHAR(255)` | YES | — | — | User-facing filename |
| `sort_order` | `SMALLINT` | NO | `0` | — | Display order |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

**Indexes**: `idx_activity_attachment_activity_id`

---

#### Table: `tag`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `name` | `VARCHAR(100)` | NO | — | `uq_tag_name` | Tag name (e.g., "machine-learning", "web-dev") |
| `category` | `VARCHAR(50)` | YES | — | — | Optional category for grouping |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

---

#### Table: `activity_tag`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `activity_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Activity |
| `tag_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Tag |

**Primary Key**: composite `(activity_id, tag_id)`

---

#### Table: `skill_category`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `name` | `VARCHAR(100)` | NO | — | `uq_skill_category_name` | "Programming Languages", "Cloud", "Design", "Soft Skills" |
| `description` | `TEXT` | YES | — | — | Category description |
| `sort_order` | `SMALLINT` | NO | `0` | — | Display order |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

---

#### Table: `skill`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `category_id` | `UUID` | YES | — | FK → `skill_category.id` | Parent category |
| `name` | `VARCHAR(100)` | NO | — | `uq_skill_name` | Skill name (e.g., "React", "Kubernetes", "System Design") |
| `description` | `TEXT` | YES | — | — | What this skill represents |
| `is_active` | `BOOLEAN` | NO | `true` | — | Available in taxonomy |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |
| `deleted_at` | `TIMESTAMPTZ` | YES | — | — | Soft delete |

**Indexes**: `uq_skill_name` (unique), `idx_skill_category_id`

---

#### Table: `student_skill`

| Attribute | Value |
|---|---|
| **Purpose** | The Skill Ledger: tracks each student's proficiency per skill |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `student_id → user.id`, `skill_id → skill.id` |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `student_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Student |
| `skill_id` | `UUID` | NO | — | FK ON DELETE RESTRICT | Skill |
| `proficiency_level` | `NUMERIC(4,3)` | NO | `0.000` | `ck_proficiency CHECK (proficiency_level >= 0 AND proficiency_level <= 1)` | 0.000 to 1.000 |
| `entries_count` | `INTEGER` | NO | `0` | — | Number of verified activities contributing |
| `last_exercised` | `TIMESTAMPTZ` | YES | — | — | Last activity date for this skill |
| `decay_status` | `decay_status_enum` | NO | `'active'` | — | `active`, `cooling`, `cold` |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | First recorded |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Last updated |

**Indexes**: unique composite `(student_id, skill_id)`, `idx_student_skill_student_id`, `idx_student_skill_decay_status`

**Notes**: Decay status computed by background job: `active` if last_exercised < 3 months, `cooling` if 3-6 months, `cold` if > 6 months.

---

#### Table: `activity_skill`

| Attribute | Value |
|---|---|
| **Purpose** | Junction table linking activities to skills they develop |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `activity_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Activity |
| `skill_id` | `UUID` | NO | — | FK ON DELETE RESTRICT | Skill |
| `confidence` | `NUMERIC(3,2)` | YES | — | `ck_confidence CHECK (confidence >= 0 AND confidence <= 1)` | AI extraction confidence (0-1) |
| `is_verified` | `BOOLEAN` | NO | `false` | — | Confirmed by faculty verification |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

**Primary Key**: composite `(activity_id, skill_id)`

---

#### Table: `skill_evidence`

| Attribute | Value |
|---|---|
| **Purpose** | Links student_skill entries to the activities that contributed to proficiency |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `student_skill_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Student skill entry |
| `activity_id` | `UUID` | NO | — | FK ON DELETE RESTRICT | Contributing activity |
| `proficiency_delta` | `NUMERIC(4,3)` | NO | — | — | How much this activity contributed |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When recorded |

**Indexes**: `idx_skill_evidence_student_skill_id`, unique composite `(student_skill_id, activity_id)`

---

### 5.5 Verification Workflow

---

#### Table: `verification`

| Attribute | Value |
|---|---|
| **Purpose** | Immutable record of faculty verification actions on activities |
| **Primary Key** | `id UUID` |
| **Deletion** | **Never deleted** — immutable audit record |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `activity_id` | `UUID` | NO | — | FK ON DELETE RESTRICT | Verified activity |
| `verifier_id` | `UUID` | NO | — | FK → `user.id` | Faculty verifier |
| `action` | `verification_action_enum` | NO | — | — | `approved`, `rejected`, `flagged` |
| `reason` | `TEXT` | YES | — | — | Rejection/flag reason |
| `ai_summary` | `TEXT` | YES | — | — | AI-generated 1-sentence truth claim |
| `ai_confidence` | `NUMERIC(3,2)` | YES | — | — | AI confidence in summary (0-1) |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When verified |

**Indexes**: `idx_verification_activity_id`, `idx_verification_verifier_id`, `idx_verification_action`, composite `(activity_id, action)`

**Notes**: This table is **append-only**. No UPDATE or DELETE operations permitted. Multiple verifications per activity track the full lifecycle (reject → resubmit → approve).

---

#### Table: `verification_comment`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `verification_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Parent verification |
| `commenter_id` | `UUID` | NO | — | FK → `user.id` | Who commented |
| `content` | `TEXT` | NO | — | — | Comment text |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When posted |

---

### 5.6 Journaling

---

#### Table: `journal_entry`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `student_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Student author |
| `week_label` | `VARCHAR(50)` | NO | — | — | "Week 1", "Week 12" |
| `date_range_start` | `DATE` | NO | — | — | Week start |
| `date_range_end` | `DATE` | NO | — | — | Week end |
| `raw_text` | `TEXT` | NO | — | — | Freeform journal text |
| `ai_draft_title` | `VARCHAR(500)` | YES | — | — | AI-generated activity title |
| `ai_draft_description` | `TEXT` | YES | — | — | AI-generated activity description |
| `ai_suggested_skills` | `TEXT[]` | YES | — | — | AI-suggested skill tags |
| `status` | `journal_status_enum` | NO | `'drafted'` | — | `drafted`, `submitted`, `verified` |
| `linked_activity_id` | `UUID` | YES | — | FK → `activity.id` | Activity created from this journal entry |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |

**Indexes**: `idx_journal_entry_student_id`, composite `(student_id, status)`, `idx_journal_entry_linked_activity_id`

---

### 5.7 Mentorship

---

#### Table: `mentor_request`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `student_id` | `UUID` | NO | — | FK → `user.id` | Requesting student |
| `mentor_id` | `UUID` | NO | — | FK → `user.id` | Target mentor |
| `status` | `mentor_request_status_enum` | NO | `'pending'` | — | `pending`, `accepted`, `rejected`, `cancelled` |
| `intro_message` | `VARCHAR(500)` | NO | — | `ck_intro_length CHECK (char_length(intro_message) <= 500)` | Student introduction |
| `match_score` | `NUMERIC(5,2)` | YES | — | `ck_match CHECK (match_score >= 0 AND match_score <= 100)` | AI-computed similarity (0-100) |
| `requested_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When requested |
| `responded_at` | `TIMESTAMPTZ` | YES | — | — | When mentor responded |

**Indexes**: `idx_mentor_request_student_id`, `idx_mentor_request_mentor_id`, `idx_mentor_request_status`, unique partial `(student_id, mentor_id) WHERE status IN ('pending', 'accepted')`

---

#### Table: `mentorship_session`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `mentor_request_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Parent mentorship |
| `title` | `VARCHAR(255)` | YES | — | — | Session title |
| `notes` | `TEXT` | YES | — | — | Session notes |
| `session_date` | `DATE` | YES | — | — | When the session occurred |
| `duration_minutes` | `SMALLINT` | YES | — | — | Session duration |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

---

#### Table: `mentorship_feedback`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `mentor_request_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Parent mentorship |
| `from_user_id` | `UUID` | NO | — | FK → `user.id` | Feedback author |
| `rating` | `SMALLINT` | YES | — | `ck_rating CHECK (rating >= 1 AND rating <= 5)` | 1-5 star rating |
| `comment` | `TEXT` | YES | — | — | Written feedback |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

---

#### Table: `chat_message`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `mentor_request_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Chat channel (mentorship) |
| `sender_id` | `UUID` | NO | — | FK → `user.id` | Message sender |
| `content` | `TEXT` | NO | — | — | Message content |
| `message_type` | `message_type_enum` | NO | `'text'` | — | `text`, `system_nudge`, `journal_draft` |
| `is_read` | `BOOLEAN` | NO | `false` | — | Read by recipient |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Sent timestamp |
| `deleted_at` | `TIMESTAMPTZ` | YES | — | — | Soft delete |

**Indexes**: `idx_chat_message_mentor_request_id`, composite `(mentor_request_id, created_at)`, `idx_chat_message_sender_id`

---

### 5.8 Recruiter Discovery

---

#### Table: `recruiter_ask`

| Attribute | Value |
|---|---|
| **Purpose** | Persistent talent pipeline: recruiter defines required skills and match threshold |
| **Primary Key** | `id UUID` |
| **Foreign Keys** | `recruiter_id → user.id` |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `recruiter_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Recruiter who created the Ask |
| `title` | `VARCHAR(255)` | NO | — | — | Ask title (e.g., "Junior SRE") |
| `company` | `VARCHAR(255)` | NO | — | — | Company name |
| `jd_text` | `TEXT` | YES | — | — | Full JD text (for AI parsing) |
| `jd_file_id` | `UUID` | YES | — | FK → `file_asset.id` | Uploaded JD file |
| `match_threshold` | `NUMERIC(5,2)` | NO | `85.00` | `ck_threshold CHECK (match_threshold >= 0 AND match_threshold <= 100)` | Minimum match % to alert |
| `is_active` | `BOOLEAN` | NO | `true` | — | Currently monitoring |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |

**Indexes**: `idx_recruiter_ask_recruiter_id`, `idx_recruiter_ask_is_active` (partial: WHERE is_active = true)

---

#### Table: `recruiter_ask_skill`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `ask_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Parent Ask |
| `skill_id` | `UUID` | NO | — | FK ON DELETE RESTRICT | Required skill |
| `weight` | `NUMERIC(3,2)` | NO | `1.00` | — | Importance weight (0-1) |

**Primary Key**: composite `(ask_id, skill_id)`

---

#### Table: `candidate_match`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `ask_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Parent Ask |
| `student_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Matched student |
| `match_percentage` | `NUMERIC(5,2)` | NO | — | `ck_match_pct CHECK (match_percentage >= 0 AND match_percentage <= 100)` | Match score |
| `notified_at` | `TIMESTAMPTZ` | YES | — | — | When recruiter was notified |
| `is_shortlisted` | `BOOLEAN` | NO | `false` | — | Recruiter shortlisted this candidate |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When computed |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Last recomputed |

**Indexes**: unique composite `(ask_id, student_id)`, `idx_candidate_match_student_id`, partial `WHERE match_percentage >= 85`

---

#### Table: `recruiter_watchlist`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `recruiter_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Owning recruiter |
| `name` | `VARCHAR(255)` | NO | `'Default'` | — | Watchlist name |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

---

#### Table: `recruiter_watchlist_item`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `watchlist_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Parent watchlist |
| `student_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Watched student |
| `added_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When added |
| `note` | `TEXT` | YES | — | — | Recruiter note |

**Primary Key**: composite `(watchlist_id, student_id)`

---

#### Table: `recruiter_shortlist`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `recruiter_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Owning recruiter |
| `name` | `VARCHAR(255)` | NO | — | — | Shortlist name |
| `ask_id` | `UUID` | YES | — | FK → `recruiter_ask.id` | Associated Ask (optional) |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

---

#### Table: `recruiter_shortlist_item`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `shortlist_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Parent shortlist |
| `student_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Shortlisted student |
| `added_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When added |
| `status` | `VARCHAR(30)` | NO | `'shortlisted'` | — | `shortlisted`, `contacted`, `interviewed`, `offered`, `rejected` |

**Primary Key**: composite `(shortlist_id, student_id)`

---

#### Table: `identity_reveal_request`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `recruiter_id` | `UUID` | NO | — | FK → `user.id` | Requesting recruiter |
| `student_id` | `UUID` | NO | — | FK → `user.id` | Target student |
| `status` | `VARCHAR(30)` | NO | `'pending'` | — | `pending`, `approved`, `rejected` |
| `requested_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When requested |
| `responded_at` | `TIMESTAMPTZ` | YES | — | — | When student responded |

**Indexes**: unique composite `(recruiter_id, student_id)`, `idx_identity_reveal_student_id`

---

#### Table: `recruiter_search_log`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `recruiter_id` | `UUID` | NO | — | FK → `user.id` | Searching recruiter |
| `search_query` | `JSONB` | NO | — | — | Full search parameters (skills, filters) |
| `result_count` | `INTEGER` | NO | — | — | Number of results returned |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When searched |

**Notes**: Used for curriculum gap analysis (aggregate recruiter demand signals).

---

### 5.9 Analytics & Readiness Snapshots

---

#### Table: `readiness_snapshot`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `student_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Student |
| `readiness_score` | `NUMERIC(5,2)` | NO | — | — | Score at capture time |
| `grit_velocity` | `NUMERIC(5,2)` | NO | — | — | Grit at capture time |
| `trajectory_score` | `NUMERIC(5,2)` | NO | — | — | Trajectory at capture time |
| `target_role_match` | `NUMERIC(5,2)` | YES | — | — | Match % against target role |
| `captured_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Snapshot timestamp |

**Indexes**: `idx_readiness_snapshot_student_id`, composite `(student_id, captured_at)`

---

#### Table: `growth_snapshot`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `entity_type` | `VARCHAR(30)` | NO | — | — | `student`, `department`, `institution` |
| `entity_id` | `UUID` | NO | — | — | ID of student/department/institution |
| `period` | `VARCHAR(20)` | NO | — | — | `daily`, `weekly`, `monthly` |
| `metrics` | `JSONB` | NO | — | — | Flexible metrics payload |
| `captured_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Snapshot timestamp |

**Indexes**: composite `(entity_type, entity_id, captured_at)`

**Notes**: JSONB `metrics` is justified here — the metric shape varies by entity_type and evolves over time. Example keys: `verified_activity_count`, `avg_readiness`, `skill_coverage_ratio`.

---

#### Table: `department_metric_snapshot`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `department_id` | `UUID` | NO | — | FK → `department.id` | Department |
| `verification_velocity` | `NUMERIC(7,2)` | NO | — | — | Avg verifications per week |
| `avg_readiness` | `NUMERIC(5,2)` | NO | — | — | Average student readiness |
| `shortlist_rate` | `NUMERIC(5,2)` | NO | — | — | % of students shortlisted by recruiters |
| `overall_health` | `NUMERIC(5,2)` | NO | — | — | Composite health score |
| `captured_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Snapshot timestamp |

---

#### Table: `cohort_risk_assessment`

| Attribute | Value |
|---|---|
| **Purpose** | Powers the Early Warning Radar — tracks cohort-level and student risk |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `batch_id` | `UUID` | YES | — | FK → `batch.id` | Cohort (nullable for individual assessments) |
| `student_id` | `UUID` | YES | — | FK → `user.id` | Individual student (nullable for cohort) |
| `risk_category` | `risk_category_enum` | NO | — | — | `critical`, `moderate`, `low` |
| `momentum_score` | `NUMERIC(5,2)` | NO | — | — | 0-100 momentum score |
| `momentum_trend` | `VARCHAR(10)` | NO | — | — | `up`, `down`, `flat` |
| `risk_factors` | `JSONB` | YES | — | — | Detailed risk breakdown |
| `recommended_interventions` | `JSONB` | YES | — | — | Suggested actions |
| `assessed_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Assessment timestamp |

**Indexes**: `idx_risk_batch_id`, `idx_risk_student_id`, `idx_risk_category`

---

### 5.10 Management Tools

---

#### Table: `policy_rule`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `institution_id` | `UUID` | NO | — | FK → `institution.id` | Owning institution |
| `name` | `VARCHAR(255)` | NO | — | — | Rule name |
| `description` | `TEXT` | YES | — | — | What this rule governs |
| `rule_type` | `VARCHAR(50)` | NO | — | — | `curriculum`, `placement`, `skill`, `behavioral` |
| `parameters` | `JSONB` | NO | — | — | Rule configuration |
| `version` | `INTEGER` | NO | `1` | — | Rule version |
| `is_active` | `BOOLEAN` | NO | `true` | — | Currently enforced |
| `created_by` | `UUID` | NO | — | FK → `user.id` | Creator |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

---

#### Table: `policy_simulation`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `policy_rule_id` | `UUID` | YES | — | FK → `policy_rule.id` | Rule being simulated |
| `created_by` | `UUID` | NO | — | FK → `user.id` | Who ran simulation |
| `input_parameters` | `JSONB` | NO | — | — | Simulation inputs |
| `output_results` | `JSONB` | YES | — | — | Simulation outputs |
| `status` | `VARCHAR(30)` | NO | `'pending'` | — | `pending`, `running`, `completed`, `failed` |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `completed_at` | `TIMESTAMPTZ` | YES | — | — | When completed |

---

#### Table: `intervention`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `risk_assessment_id` | `UUID` | YES | — | FK → `cohort_risk_assessment.id` | Triggering risk assessment |
| `initiated_by` | `UUID` | NO | — | FK → `user.id` | Management user who initiated |
| `type` | `VARCHAR(100)` | NO | — | — | "Schedule Workshop", "Trigger Nudge", "Curriculum Change" |
| `description` | `TEXT` | YES | — | — | Intervention details |
| `target_batch_id` | `UUID` | YES | — | FK → `batch.id` | Target cohort |
| `target_student_ids` | `UUID[]` | YES | — | — | Specific target students |
| `status` | `VARCHAR(30)` | NO | `'planned'` | — | `planned`, `in_progress`, `completed`, `cancelled` |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `completed_at` | `TIMESTAMPTZ` | YES | — | — | When completed |

---

#### Table: `curriculum_gap_report`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `institution_id` | `UUID` | NO | — | FK → `institution.id` | Institution |
| `generated_by` | `UUID` | YES | — | FK → `user.id` | Who triggered generation |
| `gap_data` | `JSONB` | NO | — | — | Array of {skill, demand_pct, coverage_pct, severity, suggested_action} |
| `headline_insight` | `TEXT` | YES | — | — | Top-line finding |
| `generated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When generated |

---

### 5.11 Admin & Moderation

---

#### Table: `moderation_flag`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `content_type` | `VARCHAR(50)` | NO | — | — | `activity`, `message`, `avatar`, `profile`, `journal` |
| `content_id` | `UUID` | NO | — | — | ID of flagged content |
| `target_user_id` | `UUID` | YES | — | FK → `user.id` | User whose content is flagged |
| `flag_type` | `flag_type_enum` | NO | — | — | `hate_speech`, `toxic`, `pii`, `duplicate`, `inappropriate_image`, `spam` |
| `severity` | `severity_enum` | NO | — | — | `critical`, `medium`, `info` |
| `source` | `VARCHAR(30)` | NO | — | — | `ai_nlp`, `ai_cv`, `ai_hash`, `user_report`, `system` |
| `ai_confidence` | `NUMERIC(3,2)` | YES | — | — | AI detection confidence (0-1) |
| `ai_run_id` | `UUID` | YES | — | FK → `ai_run.id` | AI run that generated the flag |
| `status` | `moderation_status_enum` | NO | `'pending'` | — | `pending`, `dismissed`, `actioned` |
| `reviewed_by` | `UUID` | YES | — | FK → `user.id` | Admin who reviewed |
| `reviewed_at` | `TIMESTAMPTZ` | YES | — | — | When reviewed |
| `action_taken` | `TEXT` | YES | — | — | Description of action |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When flagged |

**Indexes**: `idx_moderation_flag_status`, `idx_moderation_flag_severity`, `idx_moderation_flag_target_user`, composite `(status, severity)` for queue sorting

**Notes**: **Never deleted** — retained as compliance record.

---

#### Table: `moderation_action`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `flag_id` | `UUID` | NO | — | FK → `moderation_flag.id` | Associated flag |
| `admin_id` | `UUID` | NO | — | FK → `user.id` | Acting admin |
| `action_type` | `VARCHAR(50)` | NO | — | — | `dismiss`, `remove_content`, `warn`, `suspend`, `ban` |
| `reason` | `TEXT` | YES | — | — | Action reason |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When actioned |

---

#### Table: `ban`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `user_id` | `UUID` | NO | — | FK → `user.id` | Banned user |
| `banned_by` | `UUID` | NO | — | FK → `user.id` | Admin who issued ban |
| `reason` | `TEXT` | NO | — | — | Ban reason |
| `duration_type` | `VARCHAR(20)` | NO | — | — | `temporary`, `permanent` |
| `expires_at` | `TIMESTAMPTZ` | YES | — | — | When ban expires (NULL = permanent) |
| `is_active` | `BOOLEAN` | NO | `true` | — | Currently enforced |
| `lifted_at` | `TIMESTAMPTZ` | YES | — | — | When lifted (if early release) |
| `lifted_by` | `UUID` | YES | — | FK → `user.id` | Who lifted the ban |
| `moderation_flag_id` | `UUID` | YES | — | FK → `moderation_flag.id` | Originating flag |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When banned |

**Indexes**: `idx_ban_user_id`, partial `WHERE is_active = true`

---

#### Table: `appeal`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `ban_id` | `UUID` | NO | — | FK → `ban.id` | Associated ban |
| `user_id` | `UUID` | NO | — | FK → `user.id` | Appealing user |
| `appeal_text` | `TEXT` | NO | — | — | Appeal justification |
| `status` | `VARCHAR(30)` | NO | `'pending'` | — | `pending`, `approved`, `rejected` |
| `reviewed_by` | `UUID` | YES | — | FK → `user.id` | Reviewing admin |
| `review_note` | `TEXT` | YES | — | — | Admin response |
| `submitted_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When submitted |
| `reviewed_at` | `TIMESTAMPTZ` | YES | — | — | When reviewed |

---

#### Table: `warning`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `user_id` | `UUID` | NO | — | FK → `user.id` | Warned user |
| `issued_by` | `UUID` | NO | — | FK → `user.id` | Issuing admin |
| `reason` | `TEXT` | NO | — | — | Warning reason |
| `moderation_flag_id` | `UUID` | YES | — | FK → `moderation_flag.id` | Originating flag |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When issued |

---

### 5.12 AI System Tables

---

#### Table: `ai_model`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `name` | `VARCHAR(100)` | NO | — | `uq_ai_model_name` | Model name (e.g., "qwen2.5-1.5b-instruct") |
| `model_type` | `VARCHAR(50)` | NO | — | — | `llm`, `embedding`, `classification`, `tabular_ml` |
| `provider` | `VARCHAR(50)` | NO | — | — | `ollama`, `huggingface`, `sklearn`, `custom` |
| `version` | `VARCHAR(50)` | YES | — | — | Model version |
| `capabilities` | `TEXT[]` | YES | — | — | What the model can do |
| `config` | `JSONB` | YES | — | — | Model configuration parameters |
| `is_active` | `BOOLEAN` | NO | `true` | — | Currently available |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Registered |

**Seed Data**: qwen2.5-1.5b-instruct, qwen2.5-3b-instruct, all-MiniLM-L6-v2, bart-large-mnli, toxic-bert, xgboost-risk-scorer

---

#### Table: `ai_run`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `model_id` | `UUID` | NO | — | FK → `ai_model.id` | Model used |
| `run_type` | `VARCHAR(50)` | NO | — | — | `enhance_description`, `journal_cluster`, `skill_extract`, `similarity`, `risk_predict`, `toxicity_scan`, `mentor_match`, `jd_match`, `chat` |
| `input_hash` | `VARCHAR(128)` | YES | — | — | Hash of input for dedup |
| `input_summary` | `TEXT` | YES | — | — | Truncated input for debugging |
| `triggered_by` | `UUID` | YES | — | FK → `user.id` | User who triggered (NULL = system) |
| `status` | `ai_run_status_enum` | NO | `'pending'` | — | `pending`, `running`, `completed`, `failed`, `timed_out` |
| `latency_ms` | `INTEGER` | YES | — | — | Inference duration in milliseconds |
| `error_message` | `TEXT` | YES | — | — | Error details if failed |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When started |
| `completed_at` | `TIMESTAMPTZ` | YES | — | — | When finished |

**Indexes**: `idx_ai_run_model_id`, `idx_ai_run_status`, `idx_ai_run_run_type`, `idx_ai_run_triggered_by`

---

#### Table: `ai_prediction`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `run_id` | `UUID` | NO | — | FK → `ai_run.id` ON DELETE CASCADE | Parent run |
| `prediction_type` | `VARCHAR(50)` | NO | — | — | `risk_score`, `match_score`, `toxicity`, `similarity`, `skill_extraction` |
| `target_type` | `VARCHAR(30)` | YES | — | — | `user`, `activity`, `message` |
| `target_id` | `UUID` | YES | — | — | Target entity ID |
| `score` | `NUMERIC(5,4)` | YES | — | — | Numeric prediction (0-1 or 0-100) |
| `label` | `VARCHAR(100)` | YES | — | — | Classification label |
| `confidence` | `NUMERIC(3,2)` | YES | — | `ck_ai_confidence CHECK (confidence >= 0 AND confidence <= 1)` | Prediction confidence |
| `details` | `JSONB` | YES | — | — | Structured prediction output |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When recorded |

**Indexes**: composite `(target_type, target_id)`, `idx_ai_prediction_run_id`

---

#### Table: `ai_recommendation`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `user_id` | `UUID` | NO | — | FK → `user.id` | Target user |
| `recommendation_type` | `VARCHAR(50)` | NO | — | — | `career_path`, `skill_suggestion`, `mentor_match`, `activity_draft`, `rescue_path` |
| `run_id` | `UUID` | YES | — | FK → `ai_run.id` | Generating AI run |
| `title` | `VARCHAR(255)` | YES | — | — | Recommendation title |
| `content` | `JSONB` | NO | — | — | Structured recommendation payload |
| `confidence` | `NUMERIC(3,2)` | YES | — | — | Confidence score |
| `status` | `VARCHAR(30)` | NO | `'active'` | — | `active`, `dismissed`, `accepted`, `expired` |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When generated |
| `expires_at` | `TIMESTAMPTZ` | YES | — | — | Auto-expiry |

**Indexes**: `idx_ai_recommendation_user_id`, composite `(user_id, recommendation_type, status)`

---

#### Table: `embedding_vector`

| Attribute | Value |
|---|---|
| **Purpose** | Store pgvector embeddings for similarity search (skills, documents, profiles) |
| **Requires** | `CREATE EXTENSION IF NOT EXISTS vector;` |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `entity_type` | `VARCHAR(30)` | NO | — | — | `skill`, `activity`, `jd`, `student_profile`, `mentor_profile` |
| `entity_id` | `UUID` | NO | — | — | ID of the embedded entity |
| `model_id` | `UUID` | YES | — | FK → `ai_model.id` | Embedding model used |
| `embedding` | `VECTOR(384)` | NO | — | — | 384-dim vector (MiniLM-L6-v2) |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When computed |

**Indexes**: unique composite `(entity_type, entity_id, model_id)`, IVFFlat or HNSW index on `embedding` column for ANN search

---

### 5.13 Notifications

---

#### Table: `notification`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `user_id` | `UUID` | NO | — | FK ON DELETE CASCADE | Recipient |
| `type` | `notification_type_enum` | NO | — | — | `verification`, `achievement`, `nudge`, `system`, `recruiter_match`, `warning`, `mentor_request`, `skill_decay` |
| `title` | `VARCHAR(255)` | NO | — | — | Notification title |
| `message` | `TEXT` | NO | — | — | Notification body |
| `action_url` | `VARCHAR(512)` | YES | — | — | Deep link URL |
| `is_read` | `BOOLEAN` | NO | `false` | — | Read status |
| `read_at` | `TIMESTAMPTZ` | YES | — | — | When read |
| `metadata` | `JSONB` | YES | — | — | Extra context (source entity, actor) |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When created |

**Indexes**: composite `(user_id, is_read, created_at DESC)` for polling, `idx_notification_user_id`, partial `WHERE is_read = false`

**Deletion**: Hard delete after 90 days via scheduled job.

---

#### Table: `notification_preference`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `user_id` | `UUID` | NO | — | FK ON DELETE CASCADE | User |
| `notification_type` | `VARCHAR(50)` | NO | — | — | Notification type |
| `enabled` | `BOOLEAN` | NO | `true` | — | Opt-in/out |
| `channel` | `VARCHAR(20)` | NO | `'in_app'` | — | `in_app`, `email`, `push` |

**Primary Key**: Could also be unique composite `(user_id, notification_type, channel)`

---

### 5.14 Audit & Reporting

---

#### Table: `audit_log`

| Attribute | Value |
|---|---|
| **Purpose** | Immutable, append-only event log for compliance and debugging |
| **Primary Key** | `id UUID` |
| **Deletion** | **NEVER** — append-only, minimum 2-year retention |

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `actor_id` | `UUID` | YES | — | — | User who performed action (NULL = system) |
| `action` | `VARCHAR(100)` | NO | — | — | `user.login`, `activity.submit`, `activity.verify`, `user.ban`, etc. |
| `target_type` | `VARCHAR(50)` | YES | — | — | Entity type affected |
| `target_id` | `UUID` | YES | — | — | Entity ID affected |
| `level` | `audit_level_enum` | NO | `'INFO'` | — | `INFO`, `WARN`, `SYS`, `HEARTBEAT`, `POLL` |
| `description` | `TEXT` | YES | — | — | Human-readable description |
| `metadata` | `JSONB` | YES | — | — | Before/after snapshots, extra context |
| `ip_address` | `INET` | YES | — | — | Client IP |
| `user_agent` | `TEXT` | YES | — | — | Client info |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Event timestamp |

**Indexes**: `idx_audit_log_actor_id`, `idx_audit_log_action`, `idx_audit_log_level`, `idx_audit_log_created_at`, composite `(target_type, target_id)`, composite `(action, created_at)`

**Notes**: No UPDATE or DELETE triggers should exist on this table. Consider partitioning by `created_at` (monthly) for tables expected to reach millions of rows.

---

#### Table: `report_export`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `requested_by` | `UUID` | NO | — | FK → `user.id` | User who requested |
| `report_type` | `VARCHAR(50)` | NO | — | — | `student_proof`, `cohort_analytics`, `department_health`, `audit_export`, `recruiter_pipeline` |
| `format` | `VARCHAR(10)` | NO | — | — | `pdf`, `csv`, `xlsx` |
| `parameters` | `JSONB` | YES | — | — | Filter/scope parameters |
| `file_asset_id` | `UUID` | YES | — | FK → `file_asset.id` | Generated file |
| `status` | `VARCHAR(30)` | NO | `'queued'` | — | `queued`, `generating`, `completed`, `failed` |
| `error_message` | `TEXT` | YES | — | — | Error if failed |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | When requested |
| `completed_at` | `TIMESTAMPTZ` | YES | — | — | When ready |

---

#### Table: `scheduled_report`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `created_by` | `UUID` | NO | — | FK → `user.id` | Creator |
| `report_type` | `VARCHAR(50)` | NO | — | — | Report type |
| `frequency` | `VARCHAR(20)` | NO | — | — | `daily`, `weekly`, `monthly` |
| `parameters` | `JSONB` | YES | — | — | Report parameters |
| `next_run_at` | `TIMESTAMPTZ` | NO | — | — | Next scheduled execution |
| `last_run_at` | `TIMESTAMPTZ` | YES | — | — | Last execution |
| `is_active` | `BOOLEAN` | NO | `true` | — | Currently scheduled |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

---

### 5.15 Files & Attachments

---

#### Table: `file_asset`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `uploaded_by` | `UUID` | NO | — | FK → `user.id` | Uploader |
| `filename` | `VARCHAR(500)` | NO | — | — | Original filename |
| `mime_type` | `VARCHAR(100)` | NO | — | — | MIME type (e.g., "application/pdf") |
| `size_bytes` | `BIGINT` | NO | — | `ck_file_size CHECK (size_bytes > 0)` | File size |
| `storage_provider` | `VARCHAR(30)` | NO | `'minio'` | — | `minio`, `s3`, `local` |
| `storage_key` | `TEXT` | NO | — | — | Object storage key/path |
| `checksum_sha256` | `VARCHAR(64)` | YES | — | — | SHA-256 hash for dedup/integrity |
| `purpose` | `VARCHAR(50)` | YES | — | — | `evidence`, `avatar`, `proof_document`, `export`, `jd` |
| `is_public` | `BOOLEAN` | NO | `false` | — | Publicly accessible |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Uploaded |
| `deleted_at` | `TIMESTAMPTZ` | YES | — | — | Soft delete |

**Indexes**: `idx_file_asset_uploaded_by`, `idx_file_asset_checksum` (for anti-fraud), `idx_file_asset_purpose`

---

### 5.16 Configuration & Settings

---

#### Table: `system_setting`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `key` | `VARCHAR(100)` | NO | — | — | Setting key |
| `value` | `JSONB` | NO | — | — | Setting value |
| `description` | `TEXT` | YES | — | — | What this setting controls |
| `version` | `INTEGER` | NO | `1` | — | Setting version |
| `is_active` | `BOOLEAN` | NO | `true` | — | Current version active |
| `updated_by` | `UUID` | YES | — | FK → `user.id` | Who changed it |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |

**Indexes**: unique composite `(key, version)`, partial `WHERE is_active = true`

---

#### Table: `feature_flag`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `key` | `VARCHAR(100)` | NO | — | `uq_feature_flag_key` | Flag key (e.g., "FF_GHOST_MODE") |
| `display_name` | `VARCHAR(255)` | NO | — | — | Human-readable name |
| `description` | `TEXT` | YES | — | — | What the flag controls |
| `is_enabled` | `BOOLEAN` | NO | `false` | — | Global on/off |
| `rollout_percentage` | `SMALLINT` | NO | `0` | `ck_rollout CHECK (rollout_percentage >= 0 AND rollout_percentage <= 100)` | Percentage-based rollout |
| `target_roles` | `TEXT[]` | YES | — | — | Restrict to specific roles |
| `updated_by` | `UUID` | YES | — | FK → `user.id` | Last modifier |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |

**Seed Data**: FF_AI_ENHANCE (true), FF_GHOST_MODE (false), FF_ASK_LIST (false), FF_EARLY_WARNING (false), FF_BULK_VERIFY (true), FF_SKILL_DECAY (false)

---

#### Table: `user_preference`

| Column | Type | Nullable | Default | Constraints | Description |
|---|---|---|---|---|---|
| `id` | `UUID` | NO | `gen_random_uuid()` | PK | Unique identifier |
| `user_id` | `UUID` | NO | — | `uq_user_preference_user_id`, FK ON DELETE CASCADE | User |
| `preferences` | `JSONB` | NO | `'{}'` | — | User preference payload |
| `created_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Created |
| `updated_at` | `TIMESTAMPTZ` | NO | `NOW()` | — | Updated |

**Notes**: JSONB is justified here — preferences are freeform, user-scoped, and never joined or queried by individual keys at the database level. Example keys: `theme`, `notification_email`, `sidebar_collapsed`, `locale`.

---

## 6. Relations and Cardinality Summary

### 6.1 One-to-One Relations

| Source | Target | FK Location | Cascade | Business Meaning |
|---|---|---|---|---|
| `user` | `student_profile` | `student_profile.user_id` | CASCADE delete | Student-specific data extension |
| `user` | `faculty_profile` | `faculty_profile.user_id` | CASCADE delete | Faculty-specific data extension |
| `user` | `management_profile` | `management_profile.user_id` | CASCADE delete | Management-specific data extension |
| `user` | `recruiter_profile` | `recruiter_profile.user_id` | CASCADE delete | Recruiter-specific data extension |
| `user` | `admin_profile` | `admin_profile.user_id` | CASCADE delete | Admin-specific data extension |
| `user` | `user_preference` | `user_preference.user_id` | CASCADE delete | Per-user settings |

### 6.2 One-to-Many Relations

| Source (1) | Target (N) | FK | Cascade | Business Meaning |
|---|---|---|---|---|
| `institution` | `campus` | `campus.institution_id` | RESTRICT | University has campuses |
| `campus` | `department` | `department.campus_id` | RESTRICT | Campus has departments |
| `department` | `program` | `program.department_id` | RESTRICT | Department offers programs |
| `program` | `batch` | `batch.program_id` | RESTRICT | Program has admission batches |
| `batch` | `semester` | `semester.batch_id` | CASCADE | Batch spans semesters |
| `user` | `activity` | `activity.student_id` | RESTRICT | Student submits activities |
| `user` | `journal_entry` | `journal_entry.student_id` | CASCADE | Student writes journal entries |
| `user` | `notification` | `notification.user_id` | CASCADE | User receives notifications |
| `user` | `session` | `session.user_id` | CASCADE | User has login sessions |
| `user` | `audit_log` | `audit_log.actor_id` | SET NULL | User triggers audit events |
| `user` | `file_asset` | `file_asset.uploaded_by` | RESTRICT | User uploads files |
| `activity` | `verification` | `verification.activity_id` | RESTRICT | Activity has verification records |
| `activity` | `activity_attachment` | `activity_attachment.activity_id` | CASCADE | Activity has file attachments |
| `mentor_request` | `chat_message` | `chat_message.mentor_request_id` | CASCADE | Mentorship has chat messages |
| `mentor_request` | `mentorship_session` | `mentorship_session.mentor_request_id` | CASCADE | Mentorship has sessions |
| `mentor_request` | `mentorship_feedback` | `mentorship_feedback.mentor_request_id` | CASCADE | Mentorship has feedback |
| `recruiter_ask` | `candidate_match` | `candidate_match.ask_id` | CASCADE | Ask produces matches |
| `recruiter_ask` | `recruiter_ask_skill` | `recruiter_ask_skill.ask_id` | CASCADE | Ask requires skills |
| `recruiter_watchlist` | `recruiter_watchlist_item` | `watchlist_item.watchlist_id` | CASCADE | Watchlist has items |
| `recruiter_shortlist` | `recruiter_shortlist_item` | `shortlist_item.shortlist_id` | CASCADE | Shortlist has items |
| `ai_model` | `ai_run` | `ai_run.model_id` | RESTRICT | Model has inference runs |
| `ai_run` | `ai_prediction` | `ai_prediction.run_id` | CASCADE | Run produces predictions |
| `ban` | `appeal` | `appeal.ban_id` | CASCADE | Ban has appeals |
| `moderation_flag` | `moderation_action` | `moderation_action.flag_id` | CASCADE | Flag has admin actions |
| `skill_category` | `skill` | `skill.category_id` | SET NULL | Category groups skills |

### 6.3 Many-to-Many Relations (via Junction Tables)

| Table A | Table B | Junction Table | Business Meaning |
|---|---|---|---|
| `user` | `role` | `user_role` | Users have multiple roles |
| `role` | `permission` | `role_permission` | Roles grant permissions |
| `activity` | `tag` | `activity_tag` | Activities tagged with keywords |
| `activity` | `skill` | `activity_skill` | Activities develop skills |
| `student_skill` | `activity` | `skill_evidence` | Skills backed by activity evidence |

### 6.4 Hierarchical Relations

```
institution
  └── campus
       └── department
            └── program
                 └── batch
                      └── semester
```

Each level references its parent via FK. Deletion is RESTRICT at every level — you cannot delete a department that has programs.

### 6.5 Verification Chain

```
student submits → activity (status: pending)
  → faculty reviews → verification (action: approved/rejected/flagged)
    → if approved → student_skill updated → skill_evidence created
    → if rejected → activity (status: rejected, rejection_reason populated)
    → if flagged → moderation_flag created
```

### 6.6 Moderation Chain

```
AI scans content → moderation_flag (status: pending)
  → admin reviews → moderation_action (action_type: dismiss/warn/ban)
    → if warn → warning created
    → if ban → ban created → user.status = 'banned'
      → user submits → appeal (status: pending)
        → admin reviews → appeal (status: approved/rejected)
          → if approved → ban.is_active = false, user.status = 'active'
```

### 6.7 AI Pipeline Chain

```
trigger (user action or schedule) → ai_run (status: pending → running → completed)
  → ai_prediction (score, label, confidence)
  → ai_recommendation (career_path, skill_suggestion, mentor_match)
  → embedding_vector (stored for future similarity lookups)
```

---

## 7. Constraints and Validation Rules

### 7.1 Database-Enforced Constraints

| Domain | Constraint | Type | Table |
|---|---|---|---|
| Proficiency bounds | `proficiency_level BETWEEN 0 AND 1` | CHECK | `student_skill` |
| Score bounds | `readiness_score BETWEEN 0 AND 100` | CHECK | `student_profile` |
| Grit bounds | `grit_velocity BETWEEN 0 AND 100` | CHECK | `student_profile` |
| Match bounds | `match_threshold BETWEEN 0 AND 100` | CHECK | `recruiter_ask` |
| Match bounds | `match_percentage BETWEEN 0 AND 100` | CHECK | `candidate_match` |
| Rating bounds | `rating BETWEEN 1 AND 5` | CHECK | `mentorship_feedback` |
| Date ordering | `end_date >= start_date` | CHECK | `activity`, `semester` |
| Year bounds | `year BETWEEN 1 AND 8` | CHECK | `student_profile` |
| Duration bounds | `duration_years BETWEEN 1 AND 8` | CHECK | `program` |
| Semester bounds | `number BETWEEN 1 AND 16` | CHECK | `semester` |
| File size | `size_bytes > 0` | CHECK | `file_asset` |
| Rollout bounds | `rollout_percentage BETWEEN 0 AND 100` | CHECK | `feature_flag` |
| AI confidence | `confidence BETWEEN 0 AND 1` | CHECK | `ai_prediction` |
| Unique email | `email` is UNIQUE | UNIQUE | `user` |
| Unique skill name | `name` is UNIQUE | UNIQUE | `skill` |
| Unique role name | `name` is UNIQUE | UNIQUE | `role` |
| One active role per user | `(user_id, role_id) WHERE is_active` | UNIQUE partial | `user_role` |
| One skill per student | `(student_id, skill_id)` | UNIQUE | `student_skill` |
| One match per ask-student | `(ask_id, student_id)` | UNIQUE | `candidate_match` |
| Description min length | `char_length(description) >= 100` | CHECK | `activity` |
| Intro message max | `char_length(intro_message) <= 500` | CHECK | `mentor_request` |

### 7.2 Application-Enforced Rules

These rules are too complex for database constraints and must be enforced by backend logic:

| Rule | Enforcement Layer | Description |
|---|---|---|
| Verification immutability | API middleware | Cannot UPDATE or DELETE rows in `verification` table |
| Audit log immutability | API middleware + DB trigger | Cannot UPDATE or DELETE rows in `audit_log` |
| Ghost mode filtering | Query builder | Recruiter queries must append `WHERE ghost_mode = false` |
| Mentor request limit | API validation | Students get 1 unprompted intro per mentor |
| Recruiter reach-out budget | API validation | Check `reach_outs_used < reach_out_budget` before contact |
| Skill decay computation | Scheduled job | Background job updates `decay_status` based on `last_exercised` |
| Readiness score computation | Backend service | Composite score recalculated after each verification |
| Alert mute expiry | Scheduled job | Reset `muted_alerts` when `alert_mute_expiry` passes |
| Account approval flow | API workflow | Signup → pending_approval → faculty/admin reviews → approved/rejected |
| File upload size limit | API middleware | Configurable max file size (default 25MB) |
| Evidence hash computation | Backend service | SHA-256 computed on upload, compared for anti-fraud |

### 7.3 Status Enum Transition Rules

**Activity Status Transitions:**
```
draft → pending → approved (terminal)
                → rejected → pending (resubmission)
                → flagged → pending (after moderation review)
```

**User Approval Transitions:**
```
pending_approval → approved (terminal for approval)
                 → rejected (terminal)
```

**User Status Transitions:**
```
active → banned (via moderation)
       → suspended (via admin)
       → inactive (via soft delete)
banned → active (via successful appeal)
suspended → active (via admin release)
```

**Moderation Flag Transitions:**
```
pending → dismissed (no action needed)
        → actioned (warning/ban/content removal)
```

---

## 8. Indexing Strategy

### 8.1 General Principles

- Every foreign key column has a B-tree index
- Columns used in WHERE clauses for common queries have indexes
- Composite indexes follow the "left prefix" rule — most selective column first
- Partial indexes used where queries filter on specific status values
- GIN indexes on JSONB columns where key-path queries are expected
- IVFFlat/HNSW index on pgvector `embedding` column for ANN search
- `tsvector` GIN indexes planned for full-text search on activity descriptions

### 8.2 High-Frequency Query Patterns and Required Indexes

| Query Pattern | Table | Index |
|---|---|---|
| Get pending activities for faculty queue | `activity` | Partial: `WHERE status = 'pending'` on `(status, created_at)` |
| Get student's activities | `activity` | `idx_activity_student_id` |
| Get student's skills | `student_skill` | Composite: `(student_id, skill_id)` |
| Get unread notifications | `notification` | Composite: `(user_id, is_read, created_at DESC)` |
| Get active sessions | `session` | Partial: `WHERE is_revoked = false AND expires_at > NOW()` |
| Get audit logs by action | `audit_log` | Composite: `(action, created_at)` |
| Get audit logs by target | `audit_log` | Composite: `(target_type, target_id)` |
| Search students for recruiter | `student_profile` | Partial: `WHERE ghost_mode = false` |
| Get moderation queue | `moderation_flag` | Composite: `(status, severity)` |
| Get candidate matches above threshold | `candidate_match` | Partial: `WHERE match_percentage >= 85` |
| Get active bans | `ban` | Partial: `WHERE is_active = true` |
| Anti-fraud file dedup | `file_asset` | `idx_file_asset_checksum` |
| Evidence hash collision detection | `activity` | `idx_activity_evidence_hash` |
| Get user by email (login) | `user` | Unique: `uq_user_email` |
| Vector similarity search | `embedding_vector` | HNSW: `CREATE INDEX ON embedding_vector USING hnsw (embedding vector_cosine_ops)` |

### 8.3 Partitioning Recommendations

| Table | Partition Strategy | Reason |
|---|---|---|
| `audit_log` | Range by `created_at` (monthly) | High write volume; old partitions can be archived |
| `notification` | Range by `created_at` (monthly) | High volume; old notifications hard-deleted after 90 days |
| `ai_run` | Range by `created_at` (monthly) | High volume from continuous AI inference |
| `readiness_snapshot` | Range by `captured_at` (monthly) | Append-only snapshot data |

---

## 9. PostgreSQL Enum Definitions

All enum types must be created before tables that reference them. Listed below with their allowed values:

```sql
-- Identity & User
CREATE TYPE approval_status_enum AS ENUM ('pending_approval', 'approved', 'rejected');
CREATE TYPE user_status_enum AS ENUM ('active', 'banned', 'suspended', 'inactive');

-- Institutional
CREATE TYPE institution_status_enum AS ENUM ('active', 'inactive', 'suspended');
CREATE TYPE campus_status_enum AS ENUM ('active', 'inactive');
CREATE TYPE department_status_enum AS ENUM ('active', 'inactive');
CREATE TYPE degree_type_enum AS ENUM ('undergraduate', 'postgraduate', 'doctoral', 'diploma');

-- Activity & Skill
CREATE TYPE activity_status_enum AS ENUM ('draft', 'pending', 'approved', 'rejected', 'flagged');
CREATE TYPE decay_status_enum AS ENUM ('active', 'cooling', 'cold');

-- Verification
CREATE TYPE verification_action_enum AS ENUM ('approved', 'rejected', 'flagged');

-- Signup
CREATE TYPE signup_status_enum AS ENUM ('pending', 'approved', 'rejected');

-- Journal
CREATE TYPE journal_status_enum AS ENUM ('drafted', 'submitted', 'verified');

-- Mentorship
CREATE TYPE mentor_request_status_enum AS ENUM ('pending', 'accepted', 'rejected', 'cancelled');

-- Chat
CREATE TYPE message_type_enum AS ENUM ('text', 'system_nudge', 'journal_draft');

-- Moderation
CREATE TYPE flag_type_enum AS ENUM (
  'hate_speech', 'toxic', 'pii', 'duplicate',
  'inappropriate_image', 'spam'
);
CREATE TYPE severity_enum AS ENUM ('critical', 'medium', 'info');
CREATE TYPE moderation_status_enum AS ENUM ('pending', 'dismissed', 'actioned');

-- AI
CREATE TYPE ai_run_status_enum AS ENUM ('pending', 'running', 'completed', 'failed', 'timed_out');

-- Notification
CREATE TYPE notification_type_enum AS ENUM (
  'verification', 'achievement', 'nudge', 'system',
  'recruiter_match', 'warning', 'mentor_request', 'skill_decay'
);

-- Audit
CREATE TYPE audit_level_enum AS ENUM ('INFO', 'WARN', 'SYS', 'HEARTBEAT', 'POLL');

-- Risk
CREATE TYPE risk_category_enum AS ENUM ('critical', 'moderate', 'low');
```

---

## 10. Materialized Views & Dashboard Queries

Materialized views pre-compute expensive aggregations. They are refreshed on schedule (e.g., every 15 minutes via `pg_cron` or BullMQ).

### 10.1 Student Dashboard View

```sql
CREATE MATERIALIZED VIEW mv_student_dashboard AS
SELECT
  sp.user_id,
  u.name,
  sp.readiness_score,
  sp.grit_velocity,
  sp.trajectory_score,
  sp.target_role,
  sp.top_percentile,
  sp.profile_completion,
  COUNT(DISTINCT a.id) FILTER (WHERE a.status = 'approved') AS verified_activities,
  COUNT(DISTINCT a.id) FILTER (WHERE a.status = 'pending') AS pending_activities,
  COUNT(DISTINCT ss.id) AS total_skills,
  COUNT(DISTINCT ss.id) FILTER (WHERE ss.decay_status = 'cold') AS cold_skills,
  COUNT(DISTINCT ss.id) FILTER (WHERE ss.decay_status = 'cooling') AS cooling_skills,
  MAX(a.verified_at) AS last_verification_date
FROM student_profile sp
JOIN "user" u ON u.id = sp.user_id AND u.deleted_at IS NULL
LEFT JOIN activity a ON a.student_id = sp.user_id AND a.deleted_at IS NULL
LEFT JOIN student_skill ss ON ss.student_id = sp.user_id
GROUP BY sp.user_id, u.name, sp.readiness_score, sp.grit_velocity,
         sp.trajectory_score, sp.target_role, sp.top_percentile, sp.profile_completion
WITH NO DATA;

CREATE UNIQUE INDEX ON mv_student_dashboard (user_id);

-- Refresh command:
-- REFRESH MATERIALIZED VIEW CONCURRENTLY mv_student_dashboard;
```

### 10.2 Faculty Verification Queue View

```sql
CREATE MATERIALIZED VIEW mv_faculty_verification_queue AS
SELECT
  a.id AS activity_id,
  a.title,
  a.student_id,
  u.name AS student_name,
  at2.name AS activity_type,
  a.created_at AS submitted_at,
  a.submission_count,
  a.ai_summary,
  ARRAY_AGG(DISTINCT s.name) AS tagged_skills,
  COUNT(aa.id) AS attachment_count
FROM activity a
JOIN "user" u ON u.id = a.student_id
JOIN activity_type at2 ON at2.id = a.activity_type_id
LEFT JOIN activity_skill ask ON ask.activity_id = a.id
LEFT JOIN skill s ON s.id = ask.skill_id
LEFT JOIN activity_attachment aa ON aa.activity_id = a.id
WHERE a.status = 'pending' AND a.deleted_at IS NULL
GROUP BY a.id, a.title, a.student_id, u.name, at2.name, a.created_at,
         a.submission_count, a.ai_summary
WITH NO DATA;

CREATE UNIQUE INDEX ON mv_faculty_verification_queue (activity_id);
```

### 10.3 Department Health Scorecard

```sql
CREATE MATERIALIZED VIEW mv_department_health AS
SELECT
  d.id AS department_id,
  d.name AS department_name,
  COUNT(DISTINCT sp.user_id) AS total_students,
  AVG(sp.readiness_score) AS avg_readiness,
  AVG(sp.grit_velocity) AS avg_grit,
  COUNT(DISTINCT a.id) FILTER (WHERE a.status = 'approved'
    AND a.verified_at > NOW() - INTERVAL '7 days') AS verifications_this_week,
  COUNT(DISTINCT rsi.student_id) AS shortlisted_students,
  ROUND(
    COUNT(DISTINCT rsi.student_id)::NUMERIC /
    NULLIF(COUNT(DISTINCT sp.user_id), 0) * 100, 2
  ) AS shortlist_rate
FROM department d
LEFT JOIN student_profile sp ON sp.department_id = d.id
LEFT JOIN activity a ON a.student_id = sp.user_id AND a.deleted_at IS NULL
LEFT JOIN recruiter_shortlist_item rsi ON rsi.student_id = sp.user_id
WHERE d.deleted_at IS NULL
GROUP BY d.id, d.name
WITH NO DATA;

CREATE UNIQUE INDEX ON mv_department_health (department_id);
```

### 10.4 Recruiter Demand Heatmap

```sql
CREATE MATERIALIZED VIEW mv_recruiter_demand AS
SELECT
  s.id AS skill_id,
  s.name AS skill_name,
  sc.name AS category_name,
  COUNT(DISTINCT ras.ask_id) AS demand_count,
  AVG(ras.weight) AS avg_weight,
  COUNT(DISTINCT ss.student_id) AS student_coverage,
  ROUND(
    COUNT(DISTINCT ss.student_id)::NUMERIC /
    NULLIF((SELECT COUNT(*) FROM student_profile), 0) * 100, 2
  ) AS coverage_pct
FROM skill s
LEFT JOIN skill_category sc ON sc.id = s.category_id
LEFT JOIN recruiter_ask_skill ras ON ras.skill_id = s.id
LEFT JOIN student_skill ss ON ss.skill_id = s.id AND ss.proficiency_level > 0.3
GROUP BY s.id, s.name, sc.name
HAVING COUNT(DISTINCT ras.ask_id) > 0
WITH NO DATA;

CREATE UNIQUE INDEX ON mv_recruiter_demand (skill_id);
```

### 10.5 Refresh Schedule

| View | Refresh Interval | Method |
|---|---|---|
| `mv_student_dashboard` | Every 15 minutes | `REFRESH MATERIALIZED VIEW CONCURRENTLY` |
| `mv_faculty_verification_queue` | Every 5 minutes | `REFRESH MATERIALIZED VIEW CONCURRENTLY` |
| `mv_department_health` | Every 1 hour | `REFRESH MATERIALIZED VIEW CONCURRENTLY` |
| `mv_recruiter_demand` | Every 6 hours | `REFRESH MATERIALIZED VIEW CONCURRENTLY` |

---

## 11. Seed Data Requirements

### 11.1 System Bootstrap (Migration Seed)

These records MUST exist after initial migration:

**Roles** (6 records):
| name | display_name |
|---|---|
| `student` | Student |
| `faculty` | Faculty |
| `management` | Management |
| `admin` | Administrator |
| `recruiter` | Recruiter |
| `alumni` | Alumni |

**Permissions** (30+ records):

| code | resource | action |
|---|---|---|
| `activity.create` | activity | create |
| `activity.read` | activity | read |
| `activity.update` | activity | update |
| `activity.delete` | activity | delete |
| `activity.verify` | activity | verify |
| `activity.bulk_verify` | activity | verify |
| `user.read` | user | read |
| `user.update` | user | update |
| `user.ban` | user | delete |
| `user.approve` | user | update |
| `user.manage_roles` | user | update |
| `report.export` | report | export |
| `report.schedule` | report | create |
| `analytics.read` | analytics | read |
| `analytics.department` | analytics | read |
| `analytics.institution` | analytics | read |
| `moderation.review` | moderation | update |
| `moderation.action` | moderation | create |
| `recruiter.ask.create` | recruiter | create |
| `recruiter.search` | recruiter | read |
| `recruiter.shortlist` | recruiter | create |
| `recruiter.reveal` | recruiter | read |
| `mentor.request` | mentor | create |
| `mentor.accept` | mentor | update |
| `settings.read` | settings | read |
| `settings.update` | settings | update |
| `feature_flag.manage` | feature_flag | update |
| `journal.create` | journal | create |
| `journal.read` | journal | read |
| `notification.read` | notification | read |

**Role-Permission Mappings**:

| Role | Permissions |
|---|---|
| `student` | `activity.create`, `activity.read`, `activity.update`, `activity.delete`, `user.read`, `user.update`, `journal.create`, `journal.read`, `mentor.request`, `notification.read` |
| `faculty` | `activity.read`, `activity.verify`, `activity.bulk_verify`, `user.read`, `user.approve`, `mentor.accept`, `analytics.read`, `notification.read`, `report.export` |
| `management` | `analytics.read`, `analytics.department`, `analytics.institution`, `user.read`, `report.export`, `report.schedule`, `notification.read` |
| `admin` | ALL permissions |
| `recruiter` | `recruiter.ask.create`, `recruiter.search`, `recruiter.shortlist`, `recruiter.reveal`, `notification.read` |
| `alumni` | `activity.read`, `user.read`, `mentor.accept`, `notification.read` |

**Activity Types** (11 records):
`Hackathon`, `Certification`, `Project`, `Internship`, `Research Paper`, `Workshop`, `Club Activity`, `Open Source Contribution`, `Competition`, `Conference`, `Volunteer Work`

**Skill Categories** (8 records):
`Programming Languages`, `Frameworks & Libraries`, `Cloud & DevOps`, `Data Science & AI`, `Design & UX`, `Soft Skills`, `Domain Knowledge`, `Tools & Platforms`

**Feature Flags** (6 records):
| key | is_enabled | rollout_percentage |
|---|---|---|
| `FF_AI_ENHANCE` | true | 100 |
| `FF_GHOST_MODE` | false | 0 |
| `FF_ASK_LIST` | false | 0 |
| `FF_EARLY_WARNING` | false | 0 |
| `FF_BULK_VERIFY` | true | 100 |
| `FF_SKILL_DECAY` | false | 0 |

**AI Models** (6 records):
| name | model_type | provider |
|---|---|---|
| `qwen2.5-1.5b-instruct` | llm | ollama |
| `qwen2.5-3b-instruct` | llm | ollama |
| `all-MiniLM-L6-v2` | embedding | huggingface |
| `bart-large-mnli` | classification | huggingface |
| `toxic-bert` | classification | huggingface |
| `xgboost-risk-scorer` | tabular_ml | custom |

### 11.2 Development Seed (Demo Data)

For local development and demo purposes, the seed script should create:

- 1 institution ("Synergy University")
- 1 campus ("Main Campus")
- 3 departments (CS, ECE, Mechanical)
- 3 programs (B.Tech CS, B.Tech ECE, B.Tech Mech)
- 3 batches (2023-27, 2024-28, 2025-29)
- 1 admin user (admin@synergy.edu)
- 3 faculty users (one per department)
- 1 management user (Dean)
- 15 student users (5 per department, varying readiness levels)
- 2 recruiter users (with company profiles)
- 50+ activities across students (mix of statuses)
- 30+ skills with category assignments
- Verification records for approved activities
- Sample mentor requests and chat messages
- Sample notifications and audit logs

---

## 12. Security and Privacy

### 12.1 Data Encryption

| Layer | Strategy |
|---|---|
| At Rest | PostgreSQL `pgcrypto` extension or application-level AES-256 for PII columns |
| In Transit | TLS 1.3 for all database connections (`sslmode=require`) |
| Passwords | bcrypt (cost factor 12); never stored in plaintext |
| Tokens | Refresh tokens stored as SHA-256 hashes in `session.refresh_token_hash` |
| File Integrity | SHA-256 checksums computed on upload and stored in `file_asset.checksum_sha256` |

### 12.2 PII Columns Requiring Encryption

| Table | Column | Sensitivity |
|---|---|---|
| `user` | `email` | High — unique identifier |
| `user` | `name` | Medium — display name |
| `student_profile` | `university_id` | High — institutional identifier |
| `faculty_profile` | `employee_id` | High — institutional identifier |
| `signup_request` | `email`, `name` | High — pre-registration PII |
| `session` | `ip_address` | Medium — tracking data |
| `audit_log` | `ip_address` | Medium — compliance data |

### 12.3 Anonymization Strategy (Recruiter Discovery)

Recruiter-facing queries return anonymized student profiles by default:

```
{
  "anonymous_id": "STU-7f3a2b",      // Derived from UUID, not reversible
  "readiness_score": 87.5,
  "top_skills": ["React", "Node.js", "Docker"],
  "department": "Computer Science",
  "year": 3,
  "verified_activities": 12,
  "trajectory_score": 91.2
}
```

Real identity is revealed ONLY when:
1. Recruiter sends `identity_reveal_request`
2. Student approves the request (stored in `identity_reveal_request.status = 'approved'`)
3. Student has `ghost_mode = false`

### 12.4 Row-Level Security (RLS) Policies

For multi-tenant deployments, enable RLS on key tables:

```sql
-- Enable RLS
ALTER TABLE activity ENABLE ROW LEVEL SECURITY;

-- Students can only see their own activities
CREATE POLICY student_activity_policy ON activity
  FOR ALL
  TO authenticated_student
  USING (student_id = current_setting('app.current_user_id')::UUID);

-- Faculty can see activities in their department
CREATE POLICY faculty_activity_policy ON activity
  FOR SELECT
  TO authenticated_faculty
  USING (student_id IN (
    SELECT sp.user_id FROM student_profile sp
    WHERE sp.department_id = current_setting('app.current_department_id')::UUID
  ));

-- Admins can see everything
CREATE POLICY admin_activity_policy ON activity
  FOR ALL
  TO authenticated_admin
  USING (true);
```

### 12.5 Audit Immutability Protection

```sql
-- Prevent UPDATE on audit_log
CREATE OR REPLACE FUNCTION prevent_audit_log_modification()
RETURNS TRIGGER AS $$
BEGIN
  RAISE EXCEPTION 'UPDATE and DELETE operations are not permitted on audit_log';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tr_audit_log_no_update
  BEFORE UPDATE ON audit_log
  FOR EACH ROW
  EXECUTE FUNCTION prevent_audit_log_modification();

CREATE TRIGGER tr_audit_log_no_delete
  BEFORE DELETE ON audit_log
  FOR EACH ROW
  EXECUTE FUNCTION prevent_audit_log_modification();
```

### 12.6 Verification Immutability Protection

```sql
-- Prevent UPDATE on verification after creation
CREATE OR REPLACE FUNCTION prevent_verification_modification()
RETURNS TRIGGER AS $$
BEGIN
  RAISE EXCEPTION 'Verification records are immutable and cannot be modified';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER tr_verification_no_update
  BEFORE UPDATE ON verification
  FOR EACH ROW
  EXECUTE FUNCTION prevent_verification_modification();

CREATE TRIGGER tr_verification_no_delete
  BEFORE DELETE ON verification
  FOR EACH ROW
  EXECUTE FUNCTION prevent_verification_modification();
```

### 12.7 Data Retention Policy

| Data Type | Retention | Action After Expiry |
|---|---|---|
| Audit logs | 2 years minimum | Archive to cold storage, then purge |
| Notifications | 90 days | Hard delete |
| Sessions (expired) | 30 days | Hard delete |
| AI runs (completed) | 1 year | Archive metadata, purge raw outputs |
| Snapshots | Indefinite | Partition and archive old partitions |
| Moderation flags | Indefinite | Compliance — never deleted |
| Verifications | Indefinite | Immutable — never deleted |
| Soft-deleted users | 1 year after deletion | Anonymize PII, retain structural references |
| File assets (deleted) | 90 days after soft delete | Purge from object storage |

---

## 13. Migration Strategy

### 13.1 Migration Ordering

Migrations must respect FK dependencies. Execute in this order:

```
Phase 1 — Extensions & Enums
  ├── CREATE EXTENSION pgcrypto;
  ├── CREATE EXTENSION "uuid-ossp";
  ├── CREATE EXTENSION vector;
  └── All CREATE TYPE ... AS ENUM statements

Phase 2 — Foundation Tables (no FK dependencies)
  ├── institution
  ├── role
  ├── permission
  ├── tag
  ├── skill_category
  ├── activity_type
  └── ai_model

Phase 3 — Structural Hierarchy
  ├── campus (→ institution)
  ├── department (→ campus, institution)
  ├── program (→ department)
  ├── batch (→ program)
  └── semester (→ batch)

Phase 4 — Core User Tables
  ├── file_asset (needed by user.avatar_file_id)
  ├── user (→ institution, file_asset)
  ├── auth_identity (→ user)
  ├── session (→ user)
  ├── user_role (→ user, role)
  ├── role_permission (→ role, permission)
  └── signup_request (→ institution, file_asset, user)

Phase 5 — Profile Extensions
  ├── student_profile (→ user, department, batch)
  ├── faculty_profile (→ user, department)
  ├── management_profile (→ user, department)
  ├── recruiter_profile (→ user)
  ├── admin_profile (→ user)
  └── user_preference (→ user)

Phase 6 — Activity & Skill Domain
  ├── skill (→ skill_category)
  ├── activity (→ user, activity_type)
  ├── activity_attachment (→ activity, file_asset)
  ├── activity_tag (→ activity, tag)
  ├── activity_skill (→ activity, skill)
  ├── student_skill (→ user, skill)
  ├── skill_evidence (→ student_skill, activity)
  └── journal_entry (→ user, activity)

Phase 7 — Verification
  ├── verification (→ activity, user)
  └── verification_comment (→ verification, user)

Phase 8 — Mentorship
  ├── mentor_request (→ user, user)
  ├── mentorship_session (→ mentor_request)
  ├── mentorship_feedback (→ mentor_request, user)
  └── chat_message (→ mentor_request, user)

Phase 9 — Recruiter Domain
  ├── recruiter_ask (→ user, file_asset)
  ├── recruiter_ask_skill (→ recruiter_ask, skill)
  ├── candidate_match (→ recruiter_ask, user)
  ├── recruiter_watchlist (→ user)
  ├── recruiter_watchlist_item (→ watchlist, user)
  ├── recruiter_shortlist (→ user, recruiter_ask)
  ├── recruiter_shortlist_item (→ shortlist, user)
  ├── identity_reveal_request (→ user, user)
  └── recruiter_search_log (→ user)

Phase 10 — Analytics & Management
  ├── readiness_snapshot (→ user)
  ├── growth_snapshot
  ├── department_metric_snapshot (→ department)
  ├── cohort_risk_assessment (→ batch, user)
  ├── policy_rule (→ institution, user)
  ├── policy_simulation (→ policy_rule, user)
  ├── intervention (→ cohort_risk_assessment, user, batch)
  └── curriculum_gap_report (→ institution, user)

Phase 11 — AI System
  ├── ai_run (→ ai_model, user)
  ├── ai_prediction (→ ai_run)
  ├── ai_recommendation (→ user, ai_run)
  └── embedding_vector (→ ai_model)

Phase 12 — Moderation & Governance
  ├── moderation_flag (→ user, ai_run)
  ├── moderation_action (→ moderation_flag, user)
  ├── ban (→ user, user, moderation_flag)
  ├── appeal (→ ban, user, user)
  ├── warning (→ user, user, moderation_flag)
  ├── feature_flag (→ user)
  └── system_setting (→ user)

Phase 13 — Notifications & Audit
  ├── notification (→ user)
  ├── notification_preference (→ user)
  ├── audit_log
  ├── report_export (→ user, file_asset)
  └── scheduled_report (→ user)

Phase 14 — Materialized Views
  ├── mv_student_dashboard
  ├── mv_faculty_verification_queue
  ├── mv_department_health
  └── mv_recruiter_demand

Phase 15 — Triggers & Functions
  ├── tr_audit_log_no_update
  ├── tr_audit_log_no_delete
  ├── tr_verification_no_update
  ├── tr_verification_no_delete
  └── fn_update_timestamp (auto-update updated_at)

Phase 16 — Seed Data
  ├── Roles
  ├── Permissions
  ├── Role-Permission mappings
  ├── Activity Types
  ├── Skill Categories + Skills
  ├── AI Models
  ├── Feature Flags
  └── Development seed (if non-production)
```

### 13.2 Prisma Integration Notes

When translating to Prisma schema:

| PostgreSQL Feature | Prisma Equivalent |
|---|---|
| UUID with `gen_random_uuid()` | `@id @default(uuid())` |
| `TIMESTAMPTZ` with `NOW()` | `@default(now())` |
| Enums | `enum ActivityStatus { DRAFT PENDING APPROVED REJECTED FLAGGED }` |
| Composite unique | `@@unique([studentId, skillId])` |
| Partial index | `@@index([status], map: "idx_activity_pending") // requires raw SQL migration` |
| `VECTOR(384)` | Unsupported natively — use `Unsupported("vector(384)")` + raw SQL |
| Check constraints | Requires raw SQL migration — Prisma does not support CHECK |
| Triggers | Requires raw SQL migration |
| Materialized views | Not supported — create via raw SQL migration |
| Table partitioning | Not supported — create via raw SQL migration |

### 13.3 Auto-Update Timestamp Trigger

```sql
CREATE OR REPLACE FUNCTION fn_update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables with updated_at column:
-- Example:
CREATE TRIGGER tr_user_updated_at
  BEFORE UPDATE ON "user"
  FOR EACH ROW
  EXECUTE FUNCTION fn_update_timestamp();

-- Repeat for: student_profile, faculty_profile, management_profile,
-- recruiter_profile, admin_profile, activity, skill, student_skill,
-- journal_entry, recruiter_ask, candidate_match, user_preference,
-- feature_flag, institution, campus, department, program, batch
```

---

## 14. Background Jobs & Scheduled Tasks

| Job | Schedule | Description | Tables Affected |
|---|---|---|---|
| Skill Decay Updater | Every 6 hours | Update `decay_status` based on `last_exercised` threshold | `student_skill` |
| Readiness Score Recompute | After each verification | Recalculate composite `readiness_score` | `student_profile` |
| Growth Snapshot Capture | Daily at 00:00 UTC | Insert daily metrics for students and departments | `growth_snapshot` |
| Readiness Snapshot Capture | Weekly on Sunday | Capture per-student readiness scores | `readiness_snapshot` |
| Department Metrics Capture | Weekly on Monday | Aggregate department-level metrics | `department_metric_snapshot` |
| Notification Cleanup | Daily at 02:00 UTC | Hard delete notifications older than 90 days | `notification` |
| Session Cleanup | Daily at 03:00 UTC | Delete expired/revoked sessions older than 30 days | `session` |
| Alert Mute Expiry | Every 1 hour | Reset `muted_alerts = false` where `alert_mute_expiry < NOW()` | `student_profile` |
| Recruiter Budget Reset | Monthly on 1st | Reset `reach_outs_used = 0` for all recruiters | `recruiter_profile` |
| Candidate Match Recompute | Every 4 hours | Recompute `candidate_match` for active Asks | `candidate_match` |
| Materialized View Refresh | 5-360 min (varies) | `REFRESH MATERIALIZED VIEW CONCURRENTLY` | All `mv_*` views |
| Cohort Risk Assessment | Weekly | Run AI risk prediction on all active students | `cohort_risk_assessment`, `ai_run` |
| Curriculum Gap Report | Monthly | Aggregate recruiter demand vs student coverage | `curriculum_gap_report` |
| File Asset Purge | Daily | Delete S3 objects for `file_asset` soft-deleted > 90 days | `file_asset` (hard delete) |
| Audit Log Partition | Monthly | Create next month's partition, archive 2yr+ partitions | `audit_log` |

---

## 15. Performance Optimization Strategies

### 15.1 Connection Pooling

```
Application → PgBouncer → PostgreSQL
              (transaction mode, pool_size=50)
```

- Use `PgBouncer` in transaction pooling mode
- Default pool size: 50 connections
- Max PostgreSQL connections: 100
- Prisma: `connection_limit=10` per instance, 5 instances = 50 pooled

### 15.2 Read Replicas

For read-heavy dashboards:
- Primary: All writes (INSERT, UPDATE, DELETE)
- Read replica: All SELECT queries for dashboards, analytics, recruiter search
- Prisma: Use `@prisma/extension-read-replicas` for automatic routing

### 15.3 Caching Strategy (Redis)

| Cache Key Pattern | TTL | Invalidation Trigger |
|---|---|---|
| `user:{id}:profile` | 10 min | Profile update |
| `user:{id}:roles` | 30 min | Role assignment change |
| `user:{id}:notifications:unread_count` | 1 min | New notification |
| `dashboard:student:{id}` | 5 min | Activity verification |
| `dashboard:faculty:queue_count` | 2 min | Activity submission |
| `dashboard:management:health:{dept_id}` | 15 min | Materialized view refresh |
| `skills:taxonomy` | 1 hour | Skill creation/update |
| `feature_flags:all` | 5 min | Flag update |

### 15.4 Query Optimization Guidelines

1. **Never `SELECT *`** — always specify required columns
2. **Use pagination** — `LIMIT/OFFSET` or cursor-based for large result sets
3. **Batch inserts** — use `INSERT INTO ... VALUES (...), (...), ...` for seed/bulk ops
4. **Avoid N+1** — use Prisma `include` / JOINs for related data
5. **Use `EXISTS` over `IN`** for subquery checks
6. **Leverage partial indexes** — avoid full-table scans on status-filtered queries
7. **Monitor slow queries** — `pg_stat_statements` extension for query performance tracking

---

## 16. Complete Table Inventory

### 16.1 Full Table List (60 Tables)

| # | Domain | Table Name | Row Growth | Deletion Policy |
|---|---|---|---|---|
| 1 | Institution | `institution` | Static | Soft delete |
| 2 | Institution | `campus` | Static | Soft delete |
| 3 | Institution | `department` | Static | Soft delete |
| 4 | Institution | `program` | Static | Soft delete |
| 5 | Institution | `batch` | Low | Soft delete |
| 6 | Institution | `semester` | Low | Never |
| 7 | Identity | `user` | Medium | Soft delete |
| 8 | Identity | `auth_identity` | Low | CASCADE with user |
| 9 | Identity | `session` | High | Hard delete |
| 10 | Identity | `signup_request` | Medium | Never |
| 11 | RBAC | `role` | Static (seed) | Never |
| 12 | RBAC | `permission` | Static (seed) | Never |
| 13 | RBAC | `user_role` | Medium | Deactivate |
| 14 | RBAC | `role_permission` | Static (seed) | CASCADE |
| 15 | Profile | `student_profile` | Medium | CASCADE |
| 16 | Profile | `faculty_profile` | Low | CASCADE |
| 17 | Profile | `management_profile` | Low | CASCADE |
| 18 | Profile | `recruiter_profile` | Low | CASCADE |
| 19 | Profile | `admin_profile` | Low | CASCADE |
| 20 | Profile | `user_preference` | Medium | CASCADE |
| 21 | Activity | `activity_type` | Static (seed) | Deactivate |
| 22 | Activity | `activity` | High | Soft delete |
| 23 | Activity | `activity_attachment` | High | CASCADE |
| 24 | Activity | `tag` | Low | Never |
| 25 | Activity | `activity_tag` | High | CASCADE |
| 26 | Skill | `skill_category` | Static (seed) | Soft delete |
| 27 | Skill | `skill` | Low-Medium | Soft delete |
| 28 | Skill | `student_skill` | High | CASCADE |
| 29 | Skill | `activity_skill` | High | CASCADE |
| 30 | Skill | `skill_evidence` | High | CASCADE |
| 31 | Verify | `verification` | High | **NEVER** |
| 32 | Verify | `verification_comment` | Medium | CASCADE |
| 33 | Journal | `journal_entry` | High | Soft delete |
| 34 | Mentor | `mentor_request` | Medium | Never |
| 35 | Mentor | `mentorship_session` | Low | CASCADE |
| 36 | Mentor | `mentorship_feedback` | Low | CASCADE |
| 37 | Mentor | `chat_message` | High | Soft delete |
| 38 | Recruiter | `recruiter_ask` | Low | Deactivate |
| 39 | Recruiter | `recruiter_ask_skill` | Low | CASCADE |
| 40 | Recruiter | `candidate_match` | High | CASCADE |
| 41 | Recruiter | `recruiter_watchlist` | Low | CASCADE |
| 42 | Recruiter | `recruiter_watchlist_item` | Medium | CASCADE |
| 43 | Recruiter | `recruiter_shortlist` | Low | CASCADE |
| 44 | Recruiter | `recruiter_shortlist_item` | Medium | CASCADE |
| 45 | Recruiter | `identity_reveal_request` | Low | Never |
| 46 | Recruiter | `recruiter_search_log` | High | Archive after 1yr |
| 47 | Analytics | `readiness_snapshot` | High | Partition/archive |
| 48 | Analytics | `growth_snapshot` | High | Partition/archive |
| 49 | Analytics | `department_metric_snapshot` | Medium | Partition/archive |
| 50 | Analytics | `cohort_risk_assessment` | Medium | Archive after 1yr |
| 51 | Management | `policy_rule` | Low | Versioned |
| 52 | Management | `policy_simulation` | Low | Never |
| 53 | Management | `intervention` | Low | Never |
| 54 | Management | `curriculum_gap_report` | Low | Never |
| 55 | Moderation | `moderation_flag` | Medium | **NEVER** |
| 56 | Moderation | `moderation_action` | Low | **NEVER** |
| 57 | Moderation | `ban` | Low | **NEVER** |
| 58 | Moderation | `appeal` | Low | **NEVER** |
| 59 | Moderation | `warning` | Low | **NEVER** |
| 60 | AI | `ai_model` | Static (seed) | Deactivate |
| 61 | AI | `ai_run` | Very High | Partition/archive |
| 62 | AI | `ai_prediction` | Very High | CASCADE |
| 63 | AI | `ai_recommendation` | High | Expire/archive |
| 64 | AI | `embedding_vector` | High | Overwrite on recompute |
| 65 | Notify | `notification` | Very High | Hard delete @ 90d |
| 66 | Notify | `notification_preference` | Low | CASCADE |
| 67 | Audit | `audit_log` | Very High | Partition, archive @ 2yr |
| 68 | Audit | `report_export` | Low | Archive |
| 69 | Audit | `scheduled_report` | Low | Deactivate |
| 70 | Files | `file_asset` | High | Soft delete → purge @ 90d |
| 71 | Config | `system_setting` | Low | Versioned |
| 72 | Config | `feature_flag` | Static | Never |

### 16.2 Materialized Views (4)

| # | View Name | Refresh | Source Tables |
|---|---|---|---|
| 1 | `mv_student_dashboard` | 15 min | user, student_profile, activity, student_skill |
| 2 | `mv_faculty_verification_queue` | 5 min | activity, user, activity_type, activity_skill, skill |
| 3 | `mv_department_health` | 1 hour | department, student_profile, activity, recruiter_shortlist_item |
| 4 | `mv_recruiter_demand` | 6 hours | skill, skill_category, recruiter_ask_skill, student_skill |

### 16.3 PostgreSQL Extensions Required

| Extension | Purpose |
|---|---|
| `pgcrypto` | UUID generation (`gen_random_uuid()`), encryption functions |
| `uuid-ossp` | Additional UUID generation (fallback) |
| `vector` (pgvector) | Store and query 384-dim embeddings for similarity search |
| `pg_stat_statements` | Query performance monitoring |
| `pg_cron` (optional) | In-database job scheduling for materialized view refresh |

---

## 17. Closing Summary

### 17.1 Schema Statistics

| Metric | Count |
|---|---|
| **Total Tables** | 72 |
| **Total Materialized Views** | 4 |
| **Total PostgreSQL Enums** | 17 |
| **Total Database Triggers** | 5+ |
| **Total Stored Functions** | 3+ |
| **Total Unique Constraints** | 25+ |
| **Total Check Constraints** | 15+ |
| **Total FK Relations** | 90+ |
| **Seed Records Required** | 80+ |
| **Estimated Extensions** | 4 |

### 17.2 Key Design Decisions

1. **UUID v4 Primary Keys** — Distributed-safe, no sequential leak, Prisma-native
2. **Append-Only Verification + Audit** — Institutional trust requires tamper-proof records
3. **Profile Extension Pattern** — Avoids sparse columns on `user` table; easy to extend
4. **pgvector IN PostgreSQL** — Avoids external vector DB; good enough for <1M embeddings
5. **JSONB for Polymorphic Data** — Used sparingly and justified (preferences, metrics, risk_factors)
6. **Materialized Views** — Balances dashboard speed with data freshness via scheduled refresh
7. **Partial Indexes** — Dramatically reduces index size for status-filtered queries
8. **Soft Delete with `deleted_at`** — Preserves referential integrity across audit trail
9. **Versioned Settings** — System settings and policy rules track full change history
10. **Anti-Fraud SHA-256 Hashing** — Evidence files and activity descriptions hashed for duplicate detection

### 17.3 What This Document Does NOT Cover

| Topic | Reason |
|---|---|
| Exact Prisma `schema.prisma` file | Generated from this document; separate deliverable |
| API endpoint specifications | Covered in API design document |
| Frontend data contracts | Derived from API specs |
| Infrastructure provisioning | DevOps concern (Docker Compose, K8s manifests) |
| Monitoring and alerting | Ops concern (Prometheus, Grafana dashboards) |
| Load testing results | Requires running infrastructure |
| Cost estimation | Depends on hosting provider and scale |

### 17.4 Next Steps

1. **Review** — Stakeholders review this document and approve the schema
2. **Prisma Schema** — Generate `schema.prisma` from this blueprint
3. **Migrations** — Run `npx prisma migrate dev` to create initial schema
4. **Seed Script** — Implement `prisma/seed.ts` based on Section 11
5. **Backend API** — Build Express/Fastify routes that map to these tables
6. **AI Integration** — Set up Ollama + HuggingFace pipeline; populate `ai_model` seed
7. **Frontend Wiring** — Replace mock interceptors in `src/lib/api.ts` with real API calls
8. **Testing** — Unit tests for constraints, integration tests for workflows

---

> **End of Document**
>
> This database design document is the single source of truth for Synergy's data layer.
> All schema changes must be reflected here before being implemented in migrations.
