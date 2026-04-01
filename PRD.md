# Synergy — Product Requirements Document

> **Student Intelligence, Growth & Early Placement OS**

| Field | Value |
|---|---|
| **Version** | 1.0.0 |
| **Date** | 2026-04-01 |
| **Author** | Product & Engineering Team |
| **Status** | Draft — Pending Review |
| **Classification** | Internal — Confidential |

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Vision & Product Thesis](#3-vision--product-thesis)
4. [Goals & Success Metrics](#4-goals--success-metrics)
5. [Users & Personas](#5-users--personas)
6. [User Journeys](#6-user-journeys)
7. [Information Architecture](#7-information-architecture)
8. [Page-by-Page Requirements](#8-page-by-page-requirements)
9. [Feature Requirements](#9-feature-requirements)
10. [AI/ML Requirements](#10-aiml-requirements)
11. [Data Model Expectations](#11-data-model-expectations)
12. [Tech Stack](#12-tech-stack)
13. [Security & Privacy](#13-security--privacy)
14. [Accessibility](#14-accessibility)
15. [Performance Requirements](#15-performance-requirements)
16. [Visual & UX System](#16-visual--ux-system)
17. [Testing Requirements](#17-testing-requirements)
18. [Deployment Requirements](#18-deployment-requirements)
19. [Roadmap](#19-roadmap)
20. [Risks & Trade-offs](#20-risks--trade-offs)
21. [Open Questions](#21-open-questions)
22. [Final Product Summary](#22-final-product-summary)

---

## 1. Executive Summary

Synergy is a **Campus Intelligence Operating System** designed for universities. It replaces disconnected skill tracking spreadsheets, unverifiable student resumes, and opaque placement pipelines with a single, verified, intelligence-driven platform.

The system connects five stakeholder classes — **Students, Faculty, Management, Recruiters, and Administrators** — into one continuous loop of skill development, verification, analytics, and talent discovery. Every data point is faculty-verified, every metric is derived from real evidence, and every recommendation is powered by open-source AI models running locally or on institutional servers.

Synergy is not a learning management system. It is not a resume builder. It is a **trust engine** — the institutional source of truth for "what can this student actually do, and who verified it?"

The current codebase provides a production-ready frontend shell built on **Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion, Recharts, D3.js**, and **Three.js**, with the "Ember Obsidian" design system (Obsidian + Gold / Teal-Gold palette). All five role-based portals have functional UIs with mock data interceptors. The backend is staged for connection via a REST API at `localhost:5000/api/v1`.

---

## 2. Problem Statement

### 2.1 The Core Dysfunction

Universities today operate with a fundamentally broken feedback loop between skill development and employment:

1. **Students** accumulate activities (projects, certifications, hackathons) but have no verified, portable record of what they can actually do. Resumes are self-reported and universally distrusted by employers.
2. **Faculty** observe student growth daily but have no structured channel to validate or communicate competence to the job market. Verification, where it exists, is manual, slow, and disconnected from any downstream consumer.
3. **Management** relies on lagging indicators — graduation rates, placement percentages reported months after the fact — with zero mid-semester visibility into whether the current cohort is actually employable.
4. **Recruiters** spend disproportionate effort screening candidates because every resume looks identical and none are verifiable. Early-stage talent scouting is non-existent; recruitment happens only at the annual campus drive.
5. **Administrators** lack the tooling to maintain data integrity, moderate platform abuse, or audit institutional claims at scale.

### 2.2 Why Existing Solutions Fail

| Solution | Failure Mode |
|---|---|
| LinkedIn | Self-reported, unverified, optimized for vanity metrics |
| LMS (Moodle, Canvas) | Tracks course completion, not skill competence |
| Placement Portals | Static resume dumps with no intelligence layer |
| Internal Spreadsheets | No standardization, no auditability, no analytics |
| Career Services Offices | Manual processes, no real-time data, no recruiter self-service |

### 2.3 The Consequence

- Students graduate without proof of ability beyond a GPA
- Faculty effort in mentoring is invisible to the job market
- Management cannot course-correct curriculum until it is too late
- Recruiters default to brand-name filtering (IIT/NIT bias) because signal is absent
- Institutions lose competitive advantage because they cannot demonstrate student outcomes in real time

---

## 3. Vision & Product Thesis

### 3.1 Vision Statement

> Synergy transforms universities from passive credential factories into **active talent intelligence networks** where every skill is verified, every growth trajectory is visible, and every hiring decision is backed by institutional proof.

### 3.2 Product Thesis

If we build a platform where:
- **Students** can prove their skills with zero-friction evidence submission and faculty verification,
- **Faculty** can validate student competence in seconds instead of hours,
- **Management** can see real-time employability health of every cohort,
- **Recruiters** can discover verified talent passively instead of screening resumes actively,

Then:
- Student employability increases because proof replaces claims
- Faculty impact becomes measurable and visible
- Management gets predictive (not reactive) placement intelligence
- Recruiters get higher signal-to-noise ratio than any alternative channel
- The institution becomes the authoritative trust layer for talent in its region

### 3.3 Competitive Moat

Synergy's moat is **time-compounded institutional data**. After 4 years of operation, the platform holds the exact correlation between "Freshman Year Activity X" and "Senior Year Job Offer Y." Competitors can copy the UI; they cannot fake 4 years of proprietary success pathways.

---

## 4. Goals & Success Metrics

### 4.1 Product Goals

| # | Goal | Measured By |
|---|---|---|
| G1 | Eliminate unverified claims from student profiles | 100% of displayed skills have faculty verification |
| G2 | Reduce faculty verification burden to under 30 seconds per activity | Time-to-verify metric in analytics |
| G3 | Give management mid-semester employability visibility | Dashboard adoption and intervention rate |
| G4 | Enable recruiter passive talent discovery | Recruiter DAU and shortlist-to-hire conversion |
| G5 | Maintain platform trust and data integrity | Fraud detection rate, audit log coverage |

### 4.2 Success Metrics (MVP)

| Metric | Target | Measurement |
|---|---|---|
| Student DAU / MAU ratio | > 30% | Analytics |
| Average verification time per activity | < 30 seconds | Backend timing |
| Faculty verification completion rate | > 85% within 7 days | Queue aging metrics |
| Student activity submissions per month | > 3 per active student | Submission counts |
| Recruiter return rate | > 60% weekly login | Session analytics |
| Platform uptime | 99.5% | Monitoring |
| Page load time (P95) | < 2 seconds | Performance monitoring |
| AI recommendation accuracy (skill gap) | > 75% relevance rating | User feedback sampling |

### 4.3 Non-Goals

- Synergy is **not** a Learning Management System. It does not host courses, quizzes, or lecture content.
- Synergy is **not** a social media platform. There are no public feeds, likes, comments, or follower counts.
- Synergy does **not** replace campus placement drives. It augments them with pre-screening intelligence.
- Synergy does **not** store or process financial data (scholarships, fees).
- Synergy does **not** provide real-time video/audio communication.
- Synergy will **not** build public competitive leaderboards. Ranking creates toxicity; we use "Personal Growth Velocity" instead.

---

## 5. Users & Personas

### 5.1 Student

| Attribute | Detail |
|---|---|
| **Who** | Undergraduate or postgraduate enrolled at the university |
| **Core Need** | "Tell me what to do today to get hired, and make sure the right people see what I've done" |
| **Pain Point** | Terrified of graduating without a job; doesn't know what actions matter; hates performing or bragging |
| **Platform Goal** | Build a verified, exportable proof-of-competence portfolio with minimal friction |
| **Key Flows** | Submit activity → Get verified → Track skill growth → Get discovered by recruiters |
| **Emotional State** | Anxious about future, overwhelmed by options, seeks certainty and direction |

### 5.2 Faculty

| Attribute | Detail |
|---|---|
| **Who** | Professor, lecturer, or lab instructor affiliated with the university |
| **Core Need** | "Let me verify truth in seconds and show me who needs help privately" |
| **Pain Point** | Refuses to do more administrative data entry; wants to help students but lacks efficient tools |
| **Platform Goal** | Rapidly verify student activities, monitor cohort health, identify struggling students early |
| **Key Flows** | Review verification queue → Bulk verify → Check analytics → Flag at-risk students |
| **Emotional State** | Time-constrained, genuinely caring but administratively frustrated |

### 5.3 Management

| Attribute | Detail |
|---|---|
| **Who** | Dean, HOD, Director of Placements, Academic Coordinator |
| **Core Need** | "Give me a live feed of employability health so I can fix curriculum before recruiters tell us our students aren't ready" |
| **Pain Point** | Lagging indicators (graduation/placement rates) arrive too late for mid-semester correction |
| **Platform Goal** | Real-time cohort readiness monitoring, curriculum gap detection, predictive placement analytics |
| **Key Flows** | Review dashboard → Analyze skill heatmaps → Detect curriculum gaps → Trigger interventions |
| **Emotional State** | Strategic, data-hungry, accountable for institutional outcomes |

### 5.4 Recruiter

| Attribute | Detail |
|---|---|
| **Who** | HR professional, talent acquisition specialist, or hiring manager from an external company |
| **Core Need** | "Show me the top 5% of talent, prove they can do the work, and alert me the moment they're ready" |
| **Pain Point** | Hates reading resumes; they are all lies or AI-generated fluff; no early scouting mechanism |
| **Platform Goal** | Discover verified talent passively, build persistent talent pipelines, shortlist candidates efficiently |
| **Key Flows** | Upload JD → Create Ask-List → Get notified on matches → Review verified profiles → Shortlist |
| **Emotional State** | Skeptical of claims, values efficiency, willing to pay for signal |

### 5.5 Administrator

| Attribute | Detail |
|---|---|
| **Who** | Platform administrator, IT staff, compliance officer |
| **Core Need** | "Stop making me manually resolve conflicts. Give me robust audit trails and automated moderation" |
| **Pain Point** | Manual conflict resolution, no contextual moderation, lack of system-wide visibility |
| **Platform Goal** | Maintain platform health, moderate content, manage users, ensure data integrity and security |
| **Key Flows** | Monitor system health → Review moderation queue → Manage users → Audit logs → Configure settings |
| **Emotional State** | Risk-averse, detail-oriented, values automation and auditability |

---

## 6. User Journeys

### 6.1 Student: First Week to First Verification

```
Day 1: Student signs up → Selects role "Student" → Uploads university ID → Waits for faculty approval
Day 2: Faculty approves account → Student logs in → Sees empty Career Cockpit with onboarding prompts
Day 3: Student writes first journal entry: "Learned Docker basics this week"
Day 5: AI clusters journal entry into a draft activity submission → Student reviews and submits
Day 6: Faculty receives activity in verification queue → Reviews evidence → Approves
Day 7: Student's Skill Ledger updates with "Docker" at 20% proficiency → Readiness Score recalculates
        → First "Achievement Unlocked" toast appears
```

### 6.2 Student: Ongoing Growth Loop

```
Weekly: Student writes journal entries (2-3 minutes) → AI auto-drafts activities
Monthly: Student reviews AI-drafted submissions → Approves/edits → Submits for verification
Ongoing: Skill Ledger grows → Readiness Score climbs → Mentor matching improves
Trigger: Student selects target role "SRE at Cloudflare" → Pathfinder AI generates 12-month roadmap
Alert: Skill Decay notification → "Your Node.js proficiency is cooling. Last exercised 3 weeks ago."
Export: Before interview → One-Click Proof Export generates signed PDF with only verified claims
```

### 6.3 Faculty: Verification Workflow

```
Login: Faculty sees Verification Dashboard → Two queues: Account Approvals + Activity Submissions
Bulk Mode: Clicks "Bulk Verification" → Spreadsheet-like grid → AI pre-summarizes evidence into 1-sentence truth claims
Action: Faculty checks 15 activities → Approves 12, Rejects 2 (with reason), Flags 1 for review
Analytics: Navigates to Analytics tab → Sees cohort readiness pie chart → Notices "Skill Gap: Kubernetes" alert
Reports: Opens Student Reports → Searches specific student → Reviews full verified activity history
```

### 6.4 Management: Mid-Semester Intervention

```
Login: Dean opens Performance Dashboard → Sees 4 global stat cards + Growth Trajectory chart
Alert: Early Warning Radar shows "CS Juniors - Cloud Track" in critical state (momentum score: 34)
Drill: Clicks cohort → Sees 3 at-risk students with declining momentum trends
Action: Triggers recommended intervention: "Schedule Cloud Engineering Workshop"
Strategy: Opens Gap Analysis → Sees "70% of recruiters want Kubernetes; only 4% of seniors have it"
Decision: Recommends curriculum change to Academic Board based on live data
```

### 6.5 Recruiter: Passive Talent Pipeline

```
Onboard: Recruiter creates account → Admin approves → Recruiter accesses Discover page
Search: Filters by skills (React, TypeScript, Kubernetes) → Sees anonymized candidate clusters
Deep Dive: Clicks candidate → Sees verified skills, growth velocity, evidence portfolio
Ask-List: Uploads JD for "Junior SRE" → Sets match threshold at 85% → Creates persistent Ask
Alert: 3 weeks later → Notification: "Rahul Sharma crossed 92% match for your Junior SRE Ask"
Action: Recruiter shortlists Rahul → Requests identity reveal (permission-based)
```

### 6.6 Admin: Moderation & Platform Health

```
Login: Admin sees Systems Dashboard → 4 health metrics + System Logs terminal
Alert: Moderation Queue shows 3 flagged items → 1 Critical (NLP hate speech), 1 Medium (duplicate evidence), 1 Info
Action: Reviews critical flag → Confirms violation → Issues warning + removes content
Audit: Opens Audit Logs → Filters by "WARN" level → Reviews timeline of moderation actions
Users: Opens User Management → Searches for reported user → Reviews history → Applies suspension
```

---

## 7. Information Architecture

### 7.1 Route Structure

```
/                           → Redirect to /landing
/landing                    → Public marketing landing page
/login                      → Authentication (email + password)
/signup                     → Role-based registration
  /signup/student           → Student-specific signup fields
  /signup/faculty           → Faculty-specific signup fields
  /signup/management        → Management-specific signup fields
/demo                       → Quick demo access (role selector)

/app                        → Authenticated shell (AppShell wrapper)
  /app/student/
    /dashboard              → Career Cockpit
    /activity               → Submit Activity form
    /skills                 → Skill Ledger
    /export                 → One-Click Proof Export
    /journal                → Micro-Journaling
    /path                   → Pathfinder AI (career roadmap)
    /mentors                → Mentor Discovery
    /assistant              → AI Career Assistant (chat)
    /settings               → Profile & preferences

  /app/faculty/
    /dashboard              → Verification Queue (accounts + activities)
    /verification           → Bulk Matrix Verification
    /reports                → Student Reports directory
    /analytics              → Cohort Analytics
    /settings               → Profile & preferences

  /app/management/
    /dashboard              → Performance Overview
    /skill-graph            → D3 Interactive Skill Graph
    /analytics              → Global Analytics (export-ready)
    /leaderboard            → Growth Velocity rankings
    /radar                  → Early Warning Radar
    /gap-analysis           → Curriculum-to-Industry Gap Detector
    /health                 → Department Health Scyld
    /settings               → Profile & preferences

  /app/admin/
    /dashboard              → Systems Overview
    /users                  → User Management directory
    /moderation             → Moderation Queue
    /audit-logs             → Audit Log terminal
    /settings               → Profile & preferences

  /app/recruiter/
    /discover               → Talent Discovery (two-pane search)
    /ask-list               → Ask-List Pipeline (persistent JD matching)

  /app/messages             → Global Messaging (mentor-mentee chat)
```

### 7.2 Navigation Structure

**Sidebar** (left, fixed, 256px wide on desktop, hidden on mobile with hamburger toggle):
- Role-aware link set generated from `roleRouter.ts`
- Active tab indicator with `framer-motion layoutId` animation
- Gold accent on active state, muted text on inactive
- Recruiter links visible to both Recruiter and Management roles
- Settings link pinned to bottom

**Topbar** (sticky, full width):
- Dummy search bar (future: Command Palette with `⌘K`)
- NotificationBell (polls `/notifications` every 30s, animated dropdown)
- User Avatar dropdown (Settings, Logout)

**Mobile**: Sidebar collapses, bottom navigation or hamburger menu.

### 7.3 Auth Guard

The `AppShell` component (`src/components/layout/AppShell.tsx`) wraps all `/app/*` routes. On mount, it checks `useAuthStore` for `isAuthenticated`. If false, it redirects to `/login`. This is a client-side guard; server-side middleware should be added for production.

---

## 8. Page-by-Page Requirements

### 8.1 Landing Page (`/landing`)

**Purpose**: Convert visitors (university decision-makers, curious students) into signups. Establish trust and premium brand positioning.

**Sections (in order):**

| # | Section | Component | Purpose |
|---|---|---|---|
| 1 | Navigation | `Navigation.tsx` | Sticky top bar with logo, nav links, Login/Signup CTAs |
| 2 | Hero | `Hero.tsx` | Primary value proposition, 3D background scene (Three.js `HeroScene`), animated glass cards showing Skill Badge, Growth Velocity, and Faculty Verified stamp. Trust row: "1000+ Activities Verified", "40% Higher Recruiter Visibility", "Top 100 University Partners" |
| 3 | Problem-Agitate | `ProblemSection.tsx` | Highlights the broken status quo — unverified resumes, faculty burnout, blind management, recruiter frustration |
| 4 | Value Stack | `ValueStack.tsx` | Four value pillars for each persona — what Synergy gives students, faculty, management, and recruiters |
| 5 | Social Proof | `Testimonials.tsx` | Testimonial cards from representative personas |
| 6 | Transformation Timeline | `Timeline.tsx` | Visual journey: "Sign Up → Submit Activities → Get Verified → Get Discovered" |
| 7 | Secondary CTA | `CTASection.tsx` | Final conversion push — signup CTA with urgency framing |
| 8 | Footer | `Footer.tsx` | Links, branding, legal, social |

**Visual Rules:**
- Dark obsidian background throughout
- Gold + Teal gradient accents
- GSAP parallax tilt on hero glass cards
- Framer Motion scroll-reveal on every section (`whileInView`)
- Three.js ambient 3D particle background in hero
- No stock photos — use abstract 3D elements and glass-morphism cards

**Responsive:** Full 2-column grid on desktop, single-column stack on mobile. Hero cards stack vertically below 1024px.

**States:** N/A (static page, no loading/error states). All content is client-rendered.

---

### 8.2 Login Page (`/login`)

**Purpose**: Authenticate existing users and route them to their role-specific dashboard.

**Layout**: Centered card on obsidian background with gold/teal blur orbs.

**Components:**
- Synergy logo + wordmark (links to `/`)
- Glass card with gold gradient top border
- Email input (placeholder: `student@synergy.edu`)
- Password input
- Submit button: "Sign in to Synergy" with arrow icon
- Error state: shake animation on card + red error banner
- Footer links: "Join the waitlist" → `/signup`, "Quick Demo Access" → `/demo`

**Auth Logic (Current — Mock Mode):**
| Email | Password | Role | Redirect |
|---|---|---|---|
| `student@synergy.edu` | `student123` | Student | `/app/student/dashboard` |
| `faculty@synergy.edu` | `faculty123` | Faculty | `/app/faculty/dashboard` |
| `management@synergy.edu` | `management123` | Management | `/app/management/dashboard` |
| `justtesting@12345` | `password12345` | Admin | `/app/admin/dashboard` |

**Auth Logic (Production):**
- POST `/auth/login` with email + password
- Backend returns JWT token + user session (id, email, role, name, approvalStatus)
- Token stored in HTTP-only cookie (server-side) and session in Zustand + localStorage
- If `approvalStatus === "pending_approval"`, redirect to waiting page
- If `approvalStatus === "rejected"`, show rejection message

**States:**
- **Default**: Empty form, no errors
- **Loading**: Button text changes to "Authenticating...", disabled state
- **Error**: Card shakes (framer-motion `x: [-10, 10, -10, 10, 0]`), red error banner appears
- **Success**: Instant redirect to role dashboard

**Accessibility:** Tab order: email → password → submit. Error announced via `aria-live`. Focus ring on all interactive elements.

---

### 8.3 Signup Page (`/signup`)

**Purpose**: Register new users with role-specific information and route to approval queue.

**Layout**: Multi-step form. Step 1: Role selection. Step 2: Role-specific fields. Step 3: Confirmation.

**Role-Specific Fields:**

| Role | Required Fields |
|---|---|
| Student | Name, Email, University ID, Department, Year, ID Card Upload |
| Faculty | Name, Email, Employee ID, Department, Proof Document |
| Management | Name, Email, Role Title, Department, Appointment Letter |
| Alumni | Name, Email, Graduation Year, Company, LinkedIn Verification |

**Post-Submission:**
- Account enters `pending_approval` state
- Faculty/Admin see the signup in their verification queue
- User sees a "Your account is being reviewed" confirmation page

**Existing Sub-routes:**
- `/signup/student` — Student-specific form
- `/signup/faculty` — Faculty-specific form
- `/signup/management` — Management-specific form

---

### 8.4 Student Dashboard — Career Cockpit (`/app/student/dashboard`)

**Purpose**: Single-screen summary of the student's career readiness, growth trajectory, and next actions.

**Layout**: Grid of metric cards + charts + recommendation panels.

**Widgets:**

| Widget | Type | Data |
|---|---|---|
| Readiness Score | `RadialProgress` (SVG circular) | 0-100% composite score |
| Verified Activities | Metric card | Count of faculty-verified activities |
| Growth Trajectory | Metric card | "Rising" / "Stable" / "Declining" trend label |
| Target Role Match | Metric card | % match against selected target role |
| Skill Radar Chart | `SkillRadarChart` (Recharts Radar) | Multi-axis proficiency visualization |
| Top Assessed Skills | Checklist | Top 3 verified skills |
| Recent Verified Activity | Activity card | Last approved activity with title + type |
| Recommended Mentor | `TiltCard` | AI-matched mentor with photo, title, company |
| AI Insight Preview | Text box | One-line AI observation about growth trajectory |
| Profile Completion Bar | `ProfileCompletionBar` | Progress toward complete profile |
| Skill Decay Indicators | Visual bars | Skills with "cooling" or "cold" status highlighted |

**States:**
- **Loading**: `SkeletonLoader` shimmer placeholders for every widget
- **Empty**: First-time user sees onboarding prompts: "Submit your first activity to get started"
- **Error**: Graceful fallback message + retry button
- **Data**: Full dashboard with live metrics

**Actions:** Navigate to Submit Activity, view Skills, open Pathfinder AI, request mentor.

---

### 8.5 Submit Activity (`/app/student/activity`)

**Purpose**: Structured evidence submission for faculty verification.

**Layout**: Dual-column form (desktop), single-column (mobile).

**Fields:**
- Title (text, required)
- Activity Type (dropdown: Hackathon, Certification, Project, etc. — from `/reference/activity-types`)
- Date / Date Range (date picker)
- Description (textarea, 500-2000 chars)
- Collaborators (multi-select tag input)
- Links / Evidence URLs (repeatable URL inputs)
- File Upload (PDF, images — proof documents)

**AI Enhancement:**
- "Enhance with AI" button triggers POST `/ai/enhance-description`
- AI rewrites the description into a polished, professional claim
- Student reviews the enhanced version and can accept, edit, or discard

**Post-Submit:**
- Full-screen success state with animation
- Activity enters faculty verification queue with status `pending`

**States:**
- **Default**: Empty form with placeholders
- **Filling**: Form validation highlights (real-time)
- **AI Processing**: Loading spinner on enhance button
- **Submitting**: Button disabled, loading indicator
- **Success**: Full-screen success animation with confetti-style motion
- **Error**: Inline field errors + top-level error banner

---

### 8.6 Skill Ledger (`/app/student/skills`)

**Purpose**: Display all verified capabilities with proficiency levels.

**Layout**: Table/list of skills with progress bars.

**Per Skill Row:**
- Skill name
- Number of verified entries contributing to the skill
- Proficiency level (0-100% progress bar)
- Decay status indicator (active / cooling / cold — color-coded)
- Last exercised timestamp

**States:**
- **Empty**: "No verified skills yet. Submit your first activity to build your ledger."
- **Loading**: Shimmer skeleton rows
- **Data**: Full skill list sorted by proficiency (descending)

---

### 8.7 One-Click Proof Export (`/app/student/export`)

**Purpose**: Generate a clean, portable, verifiable proof document containing only faculty-verified claims.

**Output Formats:**
- Cryptographically signed PDF
- Live public URL: `synergy.edu/profile/p/{studentId}`

**Content:**
- Student name, department, year
- List of verified skills with proficiency levels
- Verified activity summaries with faculty verifier name and date
- QR code linking to live verification endpoint

**Why It Exists**: Students scramble to format resumes for external applications. This replaces that friction with one click and ensures Synergy branding appears externally.

---

### 8.8 Micro-Journaling (`/app/student/journal`)

**Purpose**: Reduce activity submission friction by capturing weekly reflections that AI auto-clusters into draft submissions.

**Layout**: Timeline of weekly journal entries.

**Per Entry:**
- Week label and date range
- Raw text input (freeform textarea)
- AI Draft panel (if AI has clustered 3+ weeks): shows generated title, polished description, suggested skills
- Status badge: `drafted` / `submitted` / `verified`

**AI Behavior**: After 3 weeks of journal entries, AI automatically generates a "Draft Activity Submission" with title, description, and suggested skills. Student can approve, edit, or dismiss.

**States:**
- **Empty**: "Start journaling what you learned this week. AI will help you turn it into verified activities."
- **Data**: Chronological list of entries, newest first
- **AI Draft Available**: Gold-highlighted draft card with "Submit as Activity" CTA

---

### 8.9 Pathfinder AI (`/app/student/path`)

**Purpose**: Replace generic career advice with a data-driven, step-by-step roadmap tailored to the student's target role.

**Flow:**
1. Student selects a target role (e.g., "SRE at Cloudflare", "Frontend Engineer at Vercel")
2. Pathfinder maps a 12-month step-by-step ladder based on historical data of successfully placed alumni
3. Each step shows: month, title, objectives, skill targets, recommended resources
4. Steps are color-coded by status: completed (gold), current (teal pulse), future (muted)

**Data Model** (from `mock/pathfinderSteps.ts`):
- `PathNode`: id, monthIndex, status, title, objectives[], skillTargets[], recommendedResources[]
- Resources include type: `course | book | project` with URLs

**States:**
- **No Role Selected**: Role picker with popular roles and search
- **Loading**: Skeleton timeline
- **Data**: Interactive vertical timeline with expandable step cards

---

### 8.10 Mentor Discovery (`/app/student/mentors`)

**Purpose**: Connect students with industry mentors matched by skill alignment.

**Layout**: Grid of `TiltCard` components.

**Per Card:**
- Mentor photo (avatar)
- Name, role, company
- Domain tags (e.g., "React", "System Design", "Leadership")
- Match Score badge (0-100%)
- "Request Mentorship" CTA

**Request Flow:**
- CTA opens modal with 500-character intro message textarea
- Submit dispatches mentor request (enters `pending` state)
- Mentor can accept or reject
- If accepted, chat becomes available in `/app/messages`

**Mentor Matching Logic**: AI-powered matching based on student's skill profile, target role, and mentor's domain expertise. Match score is a weighted cosine similarity of skill embeddings.

---

### 8.11 AI Career Assistant (`/app/student/assistant`)

**Purpose**: Conversational AI interface for career guidance, skill gap analysis, and structured advice.

**Layout**: Full-screen chat interface.

**Components:**
- Message bubbles (User = right-aligned gold, AI = left-aligned obsidian)
- Typing indicator (framer-motion pulsing dots)
- Quick-prompt suggestion pills at bottom
- Message input with send button

**AI Behavior:**
- Responds to career questions using structured data (student's skill ledger, verified activities, target role)
- Does NOT function as a generic ChatGPT wrapper
- Focuses on data structuring: summarizing evidence, mapping paths from strict JSON trees
- Refuses to hallucinate career advice; responds with "I don't have enough data to answer that" when uncertain

**States:**
- **Empty**: Welcome message + quick prompt suggestions
- **Typing**: Animated dots before AI response renders
- **Conversation**: Scrollable chat history
- **Error**: "Connection issue. Please try again." with retry

---

### 8.12 Faculty Verification Dashboard (`/app/faculty/dashboard`)

**Purpose**: Central queue for account approvals and activity verification.

**Layout**: Two side-by-side columns.

**Column 1 — Account Approvals:**
- List of pending signup requests (Student, Faculty, Management, Alumni)
- Each card shows: name, email, department, role type, proof document link, submitted timestamp
- Actions: Approve / Reject

**Column 2 — Activity Submissions:**
- List of pending activity submissions from students
- Each card shows: student name, activity title, type, description, evidence links
- Actions: Approve / Reject (with reason) / Flag for Review
- Warning banner for activities approaching verification deadline

**States:**
- **Empty**: "All clear! No pending verifications." with success animation
- **Loading**: Skeleton cards
- **Data**: Scrollable queue with action buttons

---

### 8.13 Bulk Matrix Verification (`/app/faculty/verification`)

**Purpose**: Replace the 1-by-1 card approval queue with a spreadsheet-like grid for mass verification.

**Layout**: Full-width data table with checkboxes.

**Columns:** Student Name | Activity Title | Type | AI Summary (1-sentence truth claim) | Evidence Link | Action (Approve/Reject checkbox)

**AI Pre-Summary**: For each submission, AI generates a 1-sentence truth claim summarizing the evidence. Faculty reads the summary instead of opening every link.

**Batch Actions**: "Approve Selected" and "Reject Selected" buttons at top.

**Why It Exists**: Faculty burnout from clicking through 50 individual submissions. This reduces verification time from minutes to seconds per batch.

---

### 8.14 Student Reports (`/app/faculty/reports`)

**Purpose**: Searchable, filterable directory of all students with verification history.

**Layout**: Table with search bar and filters.

**Columns:** Avatar | Name | Department | Verified Count | Pending Count | Readiness Score (progress bar) | Status Badge

**Filters**: Department, Year, Readiness Range, Status (Active/At-Risk/Inactive)

**Drill-Down**: Clicking a student opens their detailed verification history.

---

### 8.15 Faculty Analytics (`/app/faculty/analytics`)

**Purpose**: Cohort-level learning metrics and skill gap identification.

**Widgets:**
- Aggregate Readiness Score (Pie chart)
- Learning Velocity: Cohort vs Global (Bar chart)
- Skill Gaps Identified (list with Critical/Moderate severity, red/gold warnings)
- Trending Skills (tabular breakdown)

---

### 8.16 Management Performance Dashboard (`/app/management/dashboard`)

**Purpose**: High-level institutional snapshot for deans and HODs.

**Widgets:**
- 4 Global Stat Cards: Total Students (520), Active Departments (8), Verified Activities (1340), Placement Readiness Score (71%)
- University Growth Trajectory: Recharts line chart (6 months)
- Department Heatmap: Grid showing skill distribution across departments (React/Python/ML/Design)
- Faculty Approval Queue summary
- Mentor Excellence Leaderboard

---

### 8.17 Skill Graph (`/app/management/skill-graph`)

**Purpose**: Pinnacle visualization — interactive D3.js force-directed graph mapping the university's collective intelligence.

**Implementation**: Full-canvas D3 force simulation.

**Nodes:**
- **Skill nodes** (gold): sized by popularity (radius 15-30). Labels: React, Python, ML, AWS, Docker, Kubernetes, etc.
- **Student nodes** (teal): uniform size (radius 10). Labels: student names.

**Edges**: Connect students to their verified skills. Edge weight = proficiency level.

**Interactions:**
- Drag nodes (physics-based repositioning)
- Click node → wavy ripple effect across connected neighbors
- Hover → highlight connected subgraph
- Zoom + pan

**Data Source**: `mock/skillGraph.ts` — 18 skill nodes, 8 student nodes, 27 edges.

**Moat Value**: Over 4 years, this graph becomes canonical institutional data. Competitors cannot fake it.

---

### 8.18 Early Warning Radar (`/app/management/radar`)

**Purpose**: Algorithmic dashboard showing cohorts and students with declining momentum — giving management 6 months of lead time to intervene.

**Layout**: Cohort cards sorted by risk (critical → moderate → low).

**Per Cohort Card:**
- Name (e.g., "CS Juniors - Cloud Track")
- Student count
- Risk category badge (critical=red, moderate=gold, low=teal)
- Average Momentum Score (0-100)
- Sparkline trend (6 data points)
- Expandable student list with individual risk scores, momentum trends, last active date, missed deadlines
- Recommended Interventions with action buttons (e.g., "Schedule Workshop", "Trigger Nudge")

**Data Source**: `mock/earlyWarning.ts` — 3 cohorts (critical, moderate, low) with students and interventions.

---

### 8.19 Curriculum Gap Analysis (`/app/management/gap-analysis`)

**Purpose**: Cross-reference live recruiter demand (from Ask-Lists and JD uploads) against the aggregate skill graph of the current graduating class.

**Output**: "Missing Skills" report. Example headline: "70% of recruiters want Kubernetes; only 4% of our seniors have it verified."

**Layout:**
- Headline insight card (from `gapInsights`)
- Gap table: Skill | Category | Recruiter Demand % | Student Coverage % | Severity | Suggested Action
- Gaps sorted by severity (critical → moderate → low)
- Severity color-coding: critical=red, moderate=gold, low=teal

**Data Source**: `mock/curriculumGap.ts` — 5 gaps with demand/coverage percentages.

---

### 8.20 Department Health Scyld (`/app/management/health`)

**Purpose**: Score departments not just on grades, but on "Verification Velocity" and "Recruiter Shortlist Rates."

**Widgets:**
- Department scorecard table: Department | Verification Velocity | Avg Readiness | Recruiter Shortlist Rate | Overall Health
- Trend charts per department
- Comparison view: department vs institutional average

---

### 8.21 Growth Velocity Leaderboard (`/app/management/leaderboard`)

**Purpose**: Ranked list replacing toxic competitive leaderboards — focuses on personal growth rate, not absolute score.

**Layout**: Ranked list showing: Rank | Student Info | Verified Projects | Skill Score | Grit Velocity

**Design Decision**: This is NOT a public competitive leaderboard. It is management-only. Student-facing views use "Personal Growth Velocity" without peer comparison.

---

### 8.22 Admin Systems Dashboard (`/app/admin/dashboard`)

**Purpose**: Platform health and operations control room.

**Widgets:**
- 4 System Health Boxes: platform traffic, uptime, active sessions, error rate
- Simulated Terminal Block: "Recent System Logs" catching auth requests, ML scan flags, SSL renewals
- Management Approvals Queue summary

---

### 8.23 User Management (`/app/admin/users`)

**Purpose**: Directory controlling system access.

**Layout**: Searchable user table.

**Columns**: Name | Email | Role | Status (Active/Banned/Offline) | Last Active | Actions

**Actions per User** (framer-motion submenu):
- Edit Profile
- Change Role
- Ban User (with reason and duration)
- Suspend (temporary)
- Issue Warning

---

### 8.24 Moderation Queue (`/app/admin/moderation`)

**Purpose**: Automated content flag review center.

**Flag Sources:**
- NLP: hate speech detection
- Computer Vision: inappropriate avatar detection
- PII Detector: exposed personal information
- Duplicate Detector: identical evidence across students (anti-fraud)

**Per Flag Card**: Content preview | Flag type | Severity (Critical/Medium/Info) | Source | Actions (Dismiss / Execute Ban / Remove Content)

**States:**
- **Queue Active**: List of flagged items sorted by severity
- **Queue Clear**: Animated success state: "All clear! No pending moderation items."

---

### 8.25 Audit Logs (`/app/admin/audit-logs`)

**Purpose**: Comprehensive, searchable event log for compliance and debugging.

**Layout**: Full-height terminal-style rendering.

**Features:**
- Filters by event level: `INFO`, `WARN`, `SYS`, `HEARTBEAT`, `POLL`
- Text highlighting per level (color-coded)
- Scrollable log output
- Search within logs
- Export capability

---

### 8.26 Recruiter Discover (`/app/recruiter/discover`)

**Purpose**: Talent discovery interface — the primary recruiter experience.

**Layout**: Two-pane search directory.

**Left Pane**: Filterable, searchable candidate list.
- Search by name, department, skills
- Candidate cards: name, department, Suitability Match %
- Anonymized by default (no full name until identity reveal is requested)

**Right Pane**: Deep Dive profile view.
- Large avatar
- Composite Rank / Suitability scores
- Verified Skills badges
- Growth & Analytics velocity bars
- Evidence Portfolio: exact verified projects with proof links
- Grit Velocity and Trajectory scores

**Privacy**: Students in Ghost Mode are excluded from discovery results.

---

### 8.27 Recruiter Ask-List Pipeline (`/app/recruiter/ask-list`)

**Purpose**: Persistent, passive talent pipeline. Recruiters upload a JD; Synergy continuously monitors and alerts when students cross the match threshold.

**Flow:**
1. Recruiter uploads JD or manually specifies required skills
2. Sets match threshold (e.g., 85%)
3. Creates a persistent "Ask" — system monitors continuously
4. When a student crosses the threshold during the semester, recruiter is instantly notified
5. Recruiter can view matched candidates and shortlist

**Data Source**: `mock/askList.ts` — 3 active asks with candidates and match percentages.

**Moat Value**: True passive pipeline generation. Recruiters live in this portal.

---

### 8.28 Global Messaging (`/app/messages`)

**Purpose**: Mentor-mentee instant messaging shared across all roles.

**Layout**: Left sidebar (chat list) + Right pane (conversation).

**Left Sidebar:**
- Active chats with online/offline/pending status tags
- Unread message indicators

**Right Pane:**
- Full chat history with chronological messages
- Sender avatars and names
- System nudge messages (from Nudge Engine) styled differently
- Message input (locked if mentor request is still pending)

**Limits**: Students get 1 unprompted "introduction request" per mentor. Input is locked until the mentor accepts.

**Message Types**: `text` (standard), `system_nudge` (contextual AI nudge), `journal_draft` (shared journal drafts).

---

## 9. Feature Requirements

### 9.1 Core Utility Features (Layer 1 — Immediate Relief)

#### 9.1.1 Bulk Matrix Verification

| Attribute | Detail |
|---|---|
| **Route** | `/app/faculty/verification` |
| **Users** | Faculty |
| **Problem** | Faculty burnout from 1-by-1 card approval |
| **Solution** | Spreadsheet-like grid with AI pre-summaries |
| **AI Dependency** | Summarization model generates 1-sentence truth claims |
| **Priority** | Must Have |
| **Phase** | MVP |

#### 9.1.2 One-Click Proof Export

| Attribute | Detail |
|---|---|
| **Route** | `/app/student/export` |
| **Users** | Students |
| **Problem** | Resume formatting scramble before job applications |
| **Solution** | Instantly generate signed PDF or live public URL with only verified claims |
| **Moat** | Synergy branding exposed externally; becomes the "blue checkmark" of student competence |
| **Priority** | Must Have |
| **Phase** | MVP |

#### 9.1.3 Micro-Journaling with AI Drafting

| Attribute | Detail |
|---|---|
| **Route** | `/app/student/journal` |
| **Users** | Students |
| **Problem** | "I forgot what I did all semester" — cognitive load of formal submissions |
| **Solution** | Weekly text box → AI clusters 3 weeks of notes into polished draft activity submissions |
| **Priority** | Must Have |
| **Phase** | MVP |

### 9.2 Daily Habit Features (Layer 2 — Stickiness)

#### 9.2.1 Skill Decay & Momentum

| Attribute | Detail |
|---|---|
| **Location** | `/app/student/dashboard` and `/app/student/skills` |
| **Users** | Students |
| **Mechanic** | Skills visually "cool down" (lose percentage) if not exercised within 6 months |
| **Status Levels** | Active (green) → Cooling (gold, 3-6 months) → Cold (red, 6+ months) |
| **Data** | `skillDecay` field in Student model: percentage, lastExercised, status |
| **Priority** | Could Have |
| **Phase** | Phase 2 |

#### 9.2.2 Quiet Nudge Engine

| Attribute | Detail |
|---|---|
| **Scope** | Global (all roles) |
| **Problem** | Generic notification blindness |
| **Solution** | Contextual, actionable notifications. Example: "3 students matching your profile just verified a cloud computing project. Is this on your radar?" |
| **Integration** | Appears in NotificationBell dropdown and in-chat as `system_nudge` messages |
| **Priority** | Should Have |
| **Phase** | Phase 2 |

#### 9.2.3 Invisible Effort Sync

| Attribute | Detail |
|---|---|
| **Scope** | Integrations layer |
| **Problem** | Students must manually log everything |
| **Solution** | Connect to GitHub, LeetCode, Figma. Auto-pull activity into "Pending Verification" queue |
| **Priority** | Should Have |
| **Phase** | Phase 3 |

### 9.3 Institutional Backbone (Layer 3 — Lock-in)

#### 9.3.1 Early Warning Radar

| Attribute | Detail |
|---|---|
| **Route** | `/app/management/radar` |
| **Users** | Management |
| **Problem** | Management finds out about placement risks at end of year |
| **Solution** | Algorithmic cohort risk detection with 6-month lead time |
| **Priority** | Should Have |
| **Phase** | Phase 2 |

#### 9.3.2 Curriculum-to-Industry Gap Detector

| Attribute | Detail |
|---|---|
| **Route** | `/app/management/gap-analysis` |
| **Users** | Management |
| **Problem** | Curriculum-industry disconnect invisible until placement season |
| **Solution** | Cross-reference recruiter demand (Ask-Lists) against student skill graph |
| **Priority** | Must Have |
| **Phase** | Phase 2 |

#### 9.3.3 Department Health Scyld

| Attribute | Detail |
|---|---|
| **Route** | `/app/management/health` |
| **Users** | Management |
| **Problem** | Departments judged only by grades, not by real-world outcomes |
| **Solution** | Score departments on Verification Velocity and Recruiter Shortlist Rates |
| **Priority** | Should Have |
| **Phase** | Phase 2 |

### 9.4 Trust Infrastructure (Layer 4)

#### 9.4.1 Evidence Anti-Fraud Detection

| Attribute | Detail |
|---|---|
| **Scope** | System-level (background) |
| **Problem** | Multiple students submitting identical evidence for individual credit |
| **Solution** | Hash and compare all uploaded proof. Flag faculty if 5 students upload the same repository |
| **AI** | Content hashing + similarity detection |
| **Priority** | Should Have |
| **Phase** | Phase 2 |

#### 9.4.2 Alumni Vouch Network

| Attribute | Detail |
|---|---|
| **Route** | `/app/alumni/vouch` (future) |
| **Users** | Alumni, Students |
| **Problem** | Faculty cannot verify industry-specific esoteric skills |
| **Solution** | Verified alumni endorse specific capabilities, creating a network beyond graduation |
| **Priority** | Could Have |
| **Phase** | Phase 3 |

### 9.5 Intelligence Layer (Layer 5 — Predictive)

#### 9.5.1 Pathfinder AI

| Attribute | Detail |
|---|---|
| **Route** | `/app/student/path` |
| **Users** | Students |
| **Problem** | "Tell me what to do next without me asking" |
| **Solution** | Student selects target role → Synergy maps dynamically updating 12-month step-by-step ladder |
| **Data** | Historical alumni placement data + current skill profile |
| **Priority** | Should Have |
| **Phase** | Phase 2 |

#### 9.5.2 Recruiter Ask-List Automation

| Attribute | Detail |
|---|---|
| **Route** | `/app/recruiter/ask-list` |
| **Users** | Recruiters |
| **Problem** | Recruiters only search during campus drive season |
| **Solution** | Persistent "Asks" that continuously monitor and alert on threshold crossings |
| **Priority** | Must Have |
| **Phase** | Phase 2 |

### 9.6 God Mode Features (Layer 6 — Moat)

| Feature | Description | Phase |
|---|---|---|
| **Butterfly Effect Simulator** | Management sandbox: "If we adjust curriculum to require 1 cloud cert, how does projected employability change?" | Phase 3+ |
| **Zero-Click Shortlisting** | System emails recruiters before they log in: "Based on who you hired last year, here are 8 matching graduates" | Phase 3+ |
| **Grit & Trajectory Scoring** | Analyze the *derivative* of learning. Student going 0→60 in React in 3 weeks has higher Grit Velocity than one sitting at 70 all year | Phase 2 |
| **Rescue Path** | AI flow mapping "Unconventional ways to override a bad GPA" — zero judgment, purely tactical recovery | Phase 3 |
| **Quiet Potential Vouch** | Hidden recruiter-only slider where faculty vouches for "Raw Engineering Intuition" bypassing standard metrics | Phase 3 |
| **Ghost Mode** | Students toggle off public discovery until they feel ready — eliminates competitive toxicity | Phase 2 |
| **Mental Health Mute** | "I Can't Do This Today" button — mutes Skill Decay alerts for 2 weeks during finals/crises | Phase 2 |

### 9.7 Platform-Wide Utilities

| Utility | Description | Current State |
|---|---|---|
| **Notifications** | NotificationBell polling `/notifications` every 30s, animated dropdown, mark-as-read | Implemented (mock) |
| **Search** | Topbar search bar, future Command Palette (`⌘K`) via `CommandPalette.tsx` | Implemented (UI only) |
| **Achievement System** | `AchievementToast` polling `/achievements/mine/unseen`, global fixed pop-up | Implemented (mock) |
| **Profile Management** | Settings page per role | Route exists, basic |
| **Activity Feed** | Recent verified activity on dashboard | Implemented (mock) |
| **Export** | PDF/CSV export on analytics pages | Planned |
| **Command Palette** | `CommandPalette.tsx` — keyboard-driven navigation | Component exists |

---

## 10. AI/ML Requirements

### 10.1 AI Philosophy

Synergy uses AI for **data structuring, pattern detection, and evidence summarization** — not for open-ended generative conversation. The AI must never hallucinate career advice. When uncertain, it responds with "I don't have enough data to answer that."

All AI models must be:
- **Open source** and **free**
- Available through **Hugging Face** and/or **Ollama**
- Realistic to run in a student project / MVP environment
- Chosen for actual utility, not hype

### 10.2 AI Systems Inventory

#### 10.2.1 Activity Description Enhancement

| Attribute | Detail |
|---|---|
| **Purpose** | Polish student-written activity descriptions into professional, recruiter-ready language |
| **Endpoint** | POST `/ai/enhance-description` |
| **Input** | Raw student text (100-500 words) |
| **Output** | Enhanced, professional description (same length) |
| **Model Category** | Text rewriting / instruction-following LLM |
| **Recommended Model** | `Qwen/Qwen2.5-1.5B-Instruct` via Ollama |
| **Fallback** | `TinyLlama/TinyLlama-1.1B-Chat-v1.0` via Ollama |
| **Where It Runs** | Server-side via Ollama (local GPU or CPU) |
| **Phase** | MVP |
| **Limitations** | 1.5B model may struggle with highly technical jargon; output must be reviewed by student |

#### 10.2.2 Journal-to-Activity Clustering

| Attribute | Detail |
|---|---|
| **Purpose** | Cluster 3+ weeks of journal entries into a coherent activity draft with title, description, and skill tags |
| **Input** | Array of raw journal text entries (3+ entries) |
| **Output** | `{ title, description, suggestedSkills[] }` |
| **Model Category** | Summarization + classification |
| **Recommended Model** | `Qwen/Qwen2.5-1.5B-Instruct` via Ollama (same instance as enhancement) |
| **Fallback** | Rule-based keyword extraction + template generation |
| **Where It Runs** | Server-side via Ollama |
| **Phase** | MVP |

#### 10.2.3 Skill Extraction from Text

| Attribute | Detail |
|---|---|
| **Purpose** | Extract skill tags from activity descriptions, journal entries, and uploaded evidence |
| **Input** | Text content (description, journal entry) |
| **Output** | Array of skill names with confidence scores |
| **Model Category** | Named Entity Recognition / Zero-shot classification |
| **Recommended Model** | `facebook/bart-large-mnli` via Hugging Face Transformers (zero-shot classification against known skill taxonomy) |
| **Fallback** | Keyword matching against curated skill dictionary |
| **Where It Runs** | Server-side (Python microservice or Node.js with ONNX runtime) |
| **Phase** | MVP |
| **Limitations** | Zero-shot classification requires a predefined skill taxonomy as candidate labels |

#### 10.2.4 Evidence Similarity / Anti-Fraud Detection

| Attribute | Detail |
|---|---|
| **Purpose** | Detect duplicate or near-duplicate evidence submissions across students |
| **Input** | Uploaded files (PDFs, code repos) + text descriptions |
| **Output** | Similarity score (0-1) between submission pairs; flag if > 0.85 |
| **Model Category** | Sentence embeddings + cosine similarity |
| **Recommended Model** | `sentence-transformers/all-MiniLM-L6-v2` via Hugging Face (384-dim embeddings, 80MB) |
| **Fallback** | MD5/SHA256 file hashing for exact duplicates + Jaccard similarity for text |
| **Where It Runs** | Server-side (Python microservice) |
| **Phase** | Phase 2 |

#### 10.2.5 Mentor Matching

| Attribute | Detail |
|---|---|
| **Purpose** | Match students to mentors based on skill alignment, target role, and domain expertise |
| **Input** | Student skill vector + target role + mentor domain vector |
| **Output** | Match score (0-100%) + ranked mentor list |
| **Model Category** | Embedding similarity (cosine) |
| **Recommended Model** | `sentence-transformers/all-MiniLM-L6-v2` for embedding skills/domains → cosine similarity |
| **Fallback** | Weighted keyword overlap scoring |
| **Where It Runs** | Server-side |
| **Phase** | MVP |

#### 10.2.6 Career Assistant Chat

| Attribute | Detail |
|---|---|
| **Purpose** | Conversational interface for career guidance grounded in student's verified data |
| **Input** | User message + student context (skill ledger, activities, target role) |
| **Output** | Structured career advice (not open-ended generation) |
| **Model Category** | Instruction-following LLM with RAG context |
| **Recommended Model** | `Qwen/Qwen2.5-3B-Instruct` via Ollama (upgrade from 1.5B for chat quality) |
| **Fallback** | `Qwen/Qwen2.5-1.5B-Instruct` via Ollama |
| **Where It Runs** | Server-side via Ollama |
| **Phase** | MVP |
| **Constraints** | System prompt must strictly limit responses to data-backed advice. Must refuse to answer when data is insufficient. Must not generate fabricated statistics or company names. |

#### 10.2.7 Growth Prediction & Risk Scoring

| Attribute | Detail |
|---|---|
| **Purpose** | Predict student momentum trajectory and at-risk status for Early Warning Radar |
| **Input** | Historical activity frequency, verification rate, skill decay metrics, login frequency |
| **Output** | Risk score (0-100), momentum trend (up/down/flat), predicted trajectory |
| **Model Category** | Tabular ML / time-series classification |
| **Recommended Model** | Scikit-learn `GradientBoostingClassifier` or `XGBoost` (lightweight, no GPU needed) |
| **Fallback** | Rule-based scoring: weighted formula of activity frequency, decay count, login recency |
| **Where It Runs** | Server-side (Python) |
| **Phase** | Phase 2 |
| **Why not LLM** | Tabular prediction is better solved by classical ML. LLMs add latency and hallucination risk for structured numeric tasks. |

#### 10.2.8 Recruiter-Student Matching (Ask-List)

| Attribute | Detail |
|---|---|
| **Purpose** | Match student skill profiles against recruiter JD requirements for Ask-List pipeline |
| **Input** | JD text → extracted required skills vs. student skill vectors |
| **Output** | Match percentage (0-100%) per student |
| **Model Category** | Skill extraction (NER/zero-shot) + embedding similarity |
| **Recommended Model** | `facebook/bart-large-mnli` for JD skill extraction + `all-MiniLM-L6-v2` for vector similarity |
| **Fallback** | Keyword overlap with TF-IDF weighting |
| **Where It Runs** | Server-side |
| **Phase** | Phase 2 |

#### 10.2.9 Content Moderation (NLP)

| Attribute | Detail |
|---|---|
| **Purpose** | Detect hate speech, toxic content, and PII in user-generated text |
| **Input** | User text (activity descriptions, chat messages, journal entries) |
| **Output** | Classification: `safe | toxic | hate_speech | pii_detected` with confidence |
| **Model Category** | Text classification |
| **Recommended Model** | `unitary/toxic-bert` (HuggingFace, 110MB) for toxicity; regex patterns for PII |
| **Fallback** | Keyword blocklist + regex PII patterns |
| **Where It Runs** | Server-side |
| **Phase** | Phase 2 |

#### 10.2.10 Curriculum Gap Intelligence

| Attribute | Detail |
|---|---|
| **Purpose** | Cross-reference recruiter demand signals against institutional skill coverage |
| **Input** | Aggregated Ask-List required skills + aggregate student skill graph |
| **Output** | Gap report: skill, recruiter demand %, student coverage %, severity, suggested action |
| **Model Category** | Statistical analysis (not ML — pure aggregation) |
| **Recommended Approach** | SQL aggregation queries. No ML model needed. |
| **Phase** | Phase 2 |
| **Why not ML** | This is a counting/aggregation problem. ML would overfit on small datasets. |

### 10.3 AI Infrastructure Summary

| Component | Model | Size | Runtime | Phase |
|---|---|---|---|---|
| Text Enhancement | Qwen2.5-1.5B-Instruct | ~1.5GB | Ollama | MVP |
| Journal Clustering | Qwen2.5-1.5B-Instruct | shared | Ollama | MVP |
| Career Chat | Qwen2.5-3B-Instruct | ~3GB | Ollama | MVP |
| Skill Extraction | bart-large-mnli | ~1.6GB | HF/ONNX | MVP |
| Embeddings/Similarity | all-MiniLM-L6-v2 | ~80MB | HF/ONNX | MVP |
| Risk Prediction | XGBoost/sklearn | <10MB | Python | Phase 2 |
| Toxicity Detection | toxic-bert | ~110MB | HF/ONNX | Phase 2 |
| Curriculum Gap | SQL queries | N/A | Database | Phase 2 |

**Total GPU/Memory Requirement (MVP)**: ~6GB VRAM for Ollama models + ~2GB RAM for embedding models. Feasible on a single machine with a consumer GPU (RTX 3060 or better) or on CPU with slower inference.

---

## 11. Data Model Expectations

### 11.1 Core Entities

#### Users
```
User {
  id: UUID (PK)
  email: String (unique)
  passwordHash: String
  name: String
  role: Enum [student, faculty, management, admin, recruiter, alumni]
  approvalStatus: Enum [pending_approval, approved, rejected]
  department: String
  avatarUrl: String (nullable)
  ghostMode: Boolean (default: false)
  mutedAlerts: Boolean (default: false)
  alertMuteExpiry: DateTime (nullable)
  createdAt: DateTime
  updatedAt: DateTime
  lastActiveAt: DateTime
  status: Enum [active, banned, suspended, offline]
  banReason: String (nullable)
  banExpiry: DateTime (nullable)
}
```

#### Student Profile (extends User)
```
StudentProfile {
  userId: UUID (FK → User)
  universityId: String
  year: Integer
  readinessScore: Float (0-100)
  gritVelocity: Float (0-100)
  trajectoryScore: Float (0-100)
  targetRole: String (nullable)
  topPercentile: Integer (nullable)
}
```

#### Activities
```
Activity {
  id: UUID (PK)
  studentId: UUID (FK → User)
  title: String
  activityTypeId: UUID (FK → ActivityType)
  description: Text
  enhancedDescription: Text (nullable)
  startDate: Date
  endDate: Date (nullable)
  collaborators: String[] 
  evidenceLinks: String[]
  fileUploads: String[]
  status: Enum [draft, pending, approved, rejected, flagged]
  verifiedBy: UUID (FK → User, nullable)
  verifiedAt: DateTime (nullable)
  rejectionReason: String (nullable)
  evidenceHash: String (for anti-fraud)
  createdAt: DateTime
  updatedAt: DateTime
}
```

#### Skills
```
Skill {
  id: UUID (PK)
  name: String (unique)
  category: String
  description: Text (nullable)
}

StudentSkill {
  id: UUID (PK)
  studentId: UUID (FK → User)
  skillId: UUID (FK → Skill)
  proficiencyLevel: Float (0-1.0)
  entriesCount: Integer
  lastExercised: DateTime
  decayStatus: Enum [active, cooling, cold]
}
```

#### Verifications
```
Verification {
  id: UUID (PK)
  activityId: UUID (FK → Activity)
  verifierId: UUID (FK → User)
  action: Enum [approved, rejected, flagged]
  reason: String (nullable)
  aiSummary: String (nullable — 1-sentence truth claim)
  createdAt: DateTime
}
```

#### Journal Entries
```
JournalEntry {
  id: UUID (PK)
  studentId: UUID (FK → User)
  week: String
  dateRange: String
  rawText: Text
  aiDraftTitle: String (nullable)
  aiDraftDescription: Text (nullable)
  aiSuggestedSkills: String[] (nullable)
  status: Enum [drafted, submitted, verified]
  linkedActivityId: UUID (FK → Activity, nullable)
  createdAt: DateTime
}
```

#### Mentor Relationships
```
MentorRequest {
  id: UUID (PK)
  studentId: UUID (FK → User)
  mentorId: UUID (FK → User)
  status: Enum [pending, accepted, rejected]
  introMessage: String (max 500 chars)
  matchScore: Float (0-100)
  requestedAt: DateTime
  respondedAt: DateTime (nullable)
}
```

#### Recruiter Ask-Lists
```
RecruiterAsk {
  id: UUID (PK)
  recruiterId: UUID (FK → User)
  title: String
  company: String
  requiredSkills: String[]
  matchThreshold: Float (0-100)
  jdText: Text (nullable)
  isActive: Boolean (default: true)
  createdAt: DateTime
}

CandidateMatch {
  id: UUID (PK)
  askId: UUID (FK → RecruiterAsk)
  studentId: UUID (FK → User)
  matchPercentage: Float (0-100)
  notifiedAt: DateTime (nullable)
  shortlisted: Boolean (default: false)
}
```

#### Moderation Events
```
ModerationEvent {
  id: UUID (PK)
  contentType: Enum [activity, message, avatar, profile]
  contentId: UUID
  flagType: Enum [hate_speech, toxic, pii, duplicate, inappropriate_image]
  severity: Enum [critical, medium, info]
  aiConfidence: Float (0-1)
  status: Enum [pending, dismissed, actioned]
  reviewedBy: UUID (FK → User, nullable)
  actionTaken: String (nullable)
  createdAt: DateTime
}
```

#### Audit Logs
```
AuditLog {
  id: UUID (PK)
  userId: UUID (FK → User, nullable)
  action: String
  targetType: String
  targetId: UUID (nullable)
  level: Enum [INFO, WARN, SYS, HEARTBEAT, POLL]
  metadata: JSONB
  ipAddress: String (nullable)
  createdAt: DateTime
}
```

#### Notifications
```
Notification {
  id: UUID (PK)
  userId: UUID (FK → User)
  type: Enum [verification, achievement, nudge, system, recruiter_match]
  title: String
  message: Text
  isRead: Boolean (default: false)
  actionUrl: String (nullable)
  createdAt: DateTime
}
```

#### Analytics Snapshots
```
AnalyticsSnapshot {
  id: UUID (PK)
  snapshotType: Enum [department, cohort, institutional]
  entityId: String
  metrics: JSONB
  capturedAt: DateTime
}
```

#### Chat Messages
```
ChatMessage {
  id: UUID (PK)
  mentorRequestId: UUID (FK → MentorRequest)
  senderId: UUID (FK → User)
  content: Text
  messageType: Enum [text, system_nudge, journal_draft]
  createdAt: DateTime
}
```

#### Signup Requests
```
SignupRequest {
  id: UUID (PK)
  name: String
  email: String
  department: String
  type: Enum [student, faculty, management, alumni]
  proofUrl: String
  universityId: String (nullable)
  employeeId: String (nullable)
  roleTitle: String (nullable)
  gradYear: String (nullable)
  company: String (nullable)
  status: Enum [pending, approved, rejected]
  reviewedBy: UUID (FK → User, nullable)
  submittedAt: DateTime
}
```

### 11.2 Entity Relationship Summary

```
User (1) → (N) Activity
User (1) → (N) StudentSkill
User (1) → (N) JournalEntry
User (1) → (N) MentorRequest (as student)
User (1) → (N) MentorRequest (as mentor)
User (1) → (N) Notification
Activity (1) → (N) Verification
MentorRequest (1) → (N) ChatMessage
RecruiterAsk (1) → (N) CandidateMatch
User (1) → (N) AuditLog
Activity (1) → (N) ModerationEvent
```

---

## 12. Tech Stack

### 12.1 Frontend (Current — Implemented)

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| Framework | Next.js (App Router) | 16.1.6 | SSR, routing, file-based pages |
| Language | TypeScript | 5.x | Type safety |
| UI Library | React | 19.2.3 | Component architecture |
| Styling | Tailwind CSS v4 | 4.x | Utility-first CSS with custom theme |
| Animation | Framer Motion | 12.36.0 | Page transitions, micro-interactions, layout animations |
| Animation (Hero) | GSAP | 3.14.2 | Parallax tilt effects on landing page |
| 3D | Three.js + React Three Fiber + Drei | 0.183.2 | Hero background 3D scene |
| Charts | Recharts | 3.8.0 | Line, Bar, Radar, Pie charts |
| Graphs | D3.js | 7.9.0 | Force-directed skill graph |
| State | Zustand | 5.0.11 | Client-side auth state with localStorage persistence |
| Icons | Lucide React | 0.577.0 | Consistent icon set |
| Utilities | clsx + tailwind-merge | — | Conditional class merging |
| Date | date-fns | 4.1.0 | Date formatting |
| Fonts | Inter (body), Poppins (display) | — | Google Fonts via next/font |

### 12.2 Backend (Planned)

| Layer | Technology | Purpose |
|---|---|---|
| Runtime | Node.js 20+ | JavaScript server runtime |
| Framework | Express.js or Fastify | REST API framework |
| Language | TypeScript | Type safety |
| ORM | Prisma | Database queries, migrations, type-safe models |
| Validation | Zod | Request/response schema validation |
| Auth | JWT + bcrypt | Stateless authentication, password hashing |
| Session | HTTP-only cookies | Secure session transport |
| File Upload | Multer + S3-compatible | Evidence file uploads |
| Queue | BullMQ + Redis | Background job processing (AI inference, notifications) |
| WebSocket | Socket.io | Real-time messaging, notifications |
| API Pattern | RESTful JSON | `{ success: true, data: {...} }` envelope |
| Base URL | `http://localhost:5000/api/v1` | As configured in `src/lib/api.ts` |

### 12.3 AI Services

| Layer | Technology | Purpose |
|---|---|---|
| LLM Runtime | Ollama | Local LLM inference (Qwen models) |
| ML Framework | Python + scikit-learn | Tabular ML (risk scoring, prediction) |
| Embeddings | sentence-transformers (HuggingFace) | Skill/domain embedding vectors |
| NLP Pipeline | HuggingFace Transformers | Zero-shot classification, toxicity detection |
| ONNX Runtime | onnxruntime (optional) | Optimized inference for embedding models |

### 12.4 Database & Storage

| Layer | Technology | Purpose |
|---|---|---|
| Primary DB | PostgreSQL 15+ | Relational data (users, activities, skills, verifications) |
| Cache | Redis | Session cache, job queue, notification polling cache |
| Object Storage | MinIO (S3-compatible, self-hosted) | Evidence files, PDFs, avatars |
| Vector Store | pgvector (PostgreSQL extension) | Skill embedding storage for similarity search |

### 12.5 Infrastructure & DevOps

| Layer | Technology | Purpose |
|---|---|---|
| Containerization | Docker + Docker Compose | Local dev and deployment |
| Reverse Proxy | Nginx or Caddy | TLS termination, static assets |
| Monitoring | Prometheus + Grafana | Metrics, alerts, dashboards |
| Logging | Pino (structured JSON) | Application logging |
| CI/CD | GitHub Actions | Build, test, deploy automation |
| Deployment | Docker Compose (MVP) → Kubernetes (scale) | Production hosting |

---

## 13. Security & Privacy

### 13.1 Authentication & Authorization

- **RBAC (Role-Based Access Control)**: Enforced at middleware level. Each API endpoint specifies allowed roles.
- **JWT Tokens**: Signed with RS256. Access token TTL: 15 minutes. Refresh token TTL: 7 days.
- **Password Hashing**: bcrypt with cost factor 12.
- **Session Storage**: HTTP-only, Secure, SameSite=Strict cookies.
- **Client Guard**: `AppShell` redirects unauthenticated users to `/login`.
- **Server Guard**: Next.js middleware validates JWT on every `/app/*` route.

### 13.2 Data Protection

- **Encryption at Rest**: PostgreSQL with AES-256 encryption for sensitive columns (emails, PII).
- **Encryption in Transit**: TLS 1.3 on all connections.
- **File Storage**: MinIO with server-side encryption (SSE-S3).
- **PII Handling**: Automated PII detection via NLP model; flagged content quarantined.

### 13.3 Recruiter Privacy & Anonymization

- **Default Anonymization**: Recruiter Discover page shows anonymized candidates (department + skills, no name/avatar) by default.
- **Identity Reveal**: Requires explicit student consent (opt-in). Recruiter sends reveal request → student approves.
- **Ghost Mode**: Students can toggle off visibility entirely. Ghost students are excluded from all recruiter queries.
- **Recruiter Rate Limiting**: Hard limit on reach-outs based on true match percentages. Prevents spam/LinkedIn-ification.

### 13.4 Moderation Safety

- **Automated Content Scanning**: All user-generated text scanned by toxicity model before public display.
- **Evidence Anti-Fraud**: Hashing + similarity detection catches duplicate submissions silently.
- **Admin Actions Audited**: Every ban, suspension, warning, and role change logged in AuditLog with admin ID, timestamp, and reason.
- **Appeal Process**: Banned users can submit appeals reviewed by admin panel.

### 13.5 Audit Trail

- **Comprehensive Logging**: Every state-changing action (login, submit, verify, approve, reject, ban, export) creates an AuditLog entry.
- **Immutable Logs**: Audit logs are append-only. No deletion allowed.
- **Retention**: Minimum 2 years for compliance.

---

## 14. Accessibility

### 14.1 Standards

- Target: **WCAG 2.1 AA** compliance minimum.
- All interactive elements must have visible focus indicators.
- Minimum contrast ratio: 4.5:1 for normal text, 3:1 for large text.

### 14.2 Requirements

| Category | Requirement |
|---|---|
| **Keyboard** | Full keyboard navigation for all interactive elements. Tab order follows visual layout. Focus ring visible (gold/teal ring, 2px offset). |
| **Screen Readers** | Semantic HTML (`nav`, `main`, `section`, `article`). ARIA labels on icons and interactive widgets. `aria-live` regions for dynamic content (notifications, verification status changes). |
| **Color** | Never rely on color alone to convey information. All status indicators include text labels or icons alongside color. |
| **Motion** | Respect `prefers-reduced-motion`. Disable framer-motion animations and GSAP effects when enabled. Provide static alternatives for 3D hero scene. |
| **Responsive** | All pages functional at 320px viewport width minimum. Touch targets minimum 44×44px on mobile. |
| **Forms** | All inputs have visible labels (not just placeholders). Error messages associated via `aria-describedby`. Required fields marked with `aria-required`. |
| **Tables** | Data tables use `<th scope="col">` headers. Complex tables include `aria-label` descriptions. |
| **Language** | `<html lang="en">` on root element (currently implemented). |

---

## 15. Performance Requirements

### 15.1 Loading Speed

| Metric | Target | Measurement |
|---|---|---|
| First Contentful Paint (FCP) | < 1.2s | Lighthouse |
| Largest Contentful Paint (LCP) | < 2.5s | Lighthouse |
| Time to Interactive (TTI) | < 3.5s | Lighthouse |
| Cumulative Layout Shift (CLS) | < 0.1 | Lighthouse |
| First Input Delay (FID) | < 100ms | Real User Monitoring |

### 15.2 Rendering Performance

- Dashboard pages must render within 500ms after data fetch.
- D3 Skill Graph must handle 500+ nodes without frame drops below 30fps.
- Recharts must render charts with up to 1000 data points smoothly.
- Framer Motion animations must not exceed 16ms frame budget.

### 15.3 Data & API

- API response time (P95): < 200ms for standard CRUD operations.
- AI inference latency: < 5s for LLM calls (text enhancement, chat), < 500ms for embedding operations.
- Maximum dataset assumptions (MVP): 5,000 students, 50,000 activities, 200 skills, 100 mentors, 50 recruiters.

### 15.4 Caching Strategy

- **Redis**: Cache dashboard aggregations (5-minute TTL), notification counts (30-second TTL).
- **Browser**: Service worker for static assets. `stale-while-revalidate` for API responses on non-critical views.
- **CDN**: Static assets (fonts, icons, images) served via CDN with immutable caching.

---

## 16. Visual & UX System

### 16.1 Design System: Ember Obsidian

**Philosophy**: Premium dark interface that feels institutional yet modern. Every surface communicates trust. Gold accents represent verification and authority. Teal accents represent growth and potential.

### 16.2 Color Palette

| Token | Hex | Usage |
|---|---|---|
| `obsidian-900` | `#121212` | Primary background |
| `obsidian-800` | `#1C1C1C` | Card backgrounds, sidebar |
| `obsidian-750` | `#232323` | Elevated surfaces |
| `obsidian-700` | `#2A2A2A` | Borders, dividers |
| `obsidian-600` | `#333333` | Hover states, secondary surfaces |
| `gold` | `#D4A373` | Primary accent, CTAs, verification indicators |
| `gold-deep` | `#B08968` | Gold variant for depth |
| `gold-soft` | `#E9C46A` | Gold variant for highlights |
| `gold-glow` | `rgba(212,163,115,0.2)` | Ambient glow effects |
| `teal` | `#6B9080` | Secondary accent, growth metrics, student nodes |
| `teal-glow` | `rgba(107,144,128,0.15)` | Teal glow effects |
| `text-primary` | `#F1F5F9` | Primary body text |
| `text-muted` | `#94A3B8` | Secondary/helper text |
| `success` | `#38B000` | Positive indicators |
| `error` | `#EF4444` | Errors, critical alerts |
| `info` | `#60A5FA` | Informational indicators |

### 16.3 Typography

| Role | Font | Weights | Usage |
|---|---|---|---|
| Body | Inter | 300, 400, 500, 600, 700 | All body text, form labels, descriptions |
| Display | Poppins | 400, 600, 700 | Headlines, section titles, metric values |

### 16.4 Component Styling

| Component | Implementation |
|---|---|
| **Card** | `glass-card` utility: `rgba(35,35,35,0.7)` bg, `blur(12px)` backdrop, gold/10 border, deep box-shadow |
| **Button** | Variants: `primary` (gold bg), `secondary`, `outline`, `ghost`, `danger`. Framer-motion micro-scale on hover/tap |
| **Badge** | Status pills: `success`, `error`, `info`, `default`, `gold`, `teal` |
| **Progress** | `RadialProgress`: animated SVG circular ring. Linear bars with gold/teal fills |
| **TiltCard** | 3D hover tilt via `framer-motion useSpring`. Used in mentor cards and discovery |
| **Skeleton** | `skeleton-shimmer` animation: gradient slide, 1.5s infinite loop |

### 16.5 Layout Structure

- **Sidebar**: Fixed, 256px wide, left-aligned. Hidden on mobile (< 768px).
- **Topbar**: Sticky, full width, 80px height. Contains search, notifications, user menu.
- **Content Area**: Scrollable, left-padded by sidebar width on desktop. Full width on mobile.
- **Grid System**: CSS Grid and Flexbox. Responsive breakpoints at 640px, 768px, 1024px, 1280px.

### 16.6 Motion Design

| Effect | Technology | Where Used |
|---|---|---|
| Page transitions | Framer Motion `AnimatePresence` | Route changes |
| Scroll reveal | `whileInView` with `viewport: { once: true }` | Landing page sections |
| Active tab indicator | `layoutId` spring animation | Sidebar navigation |
| Card hover | Negative Y transform + gold shadow | Dashboard cards |
| 3D tilt | `useSpring` with rotation | TiltCard, mentor cards |
| GSAP parallax | `rotationX/Y` on mouse movement | Hero glass cards |
| Typing indicator | Pulsing dots animation | AI assistant chat |
| Achievement toast | Slide-in from bottom-right | Global notification |
| Shake on error | `x: [-10, 10, -10, 10, 0]` | Login form |
| Skeleton shimmer | CSS gradient animation, 1.5s loop | Loading states |

### 16.7 Dark Mode

The platform is **dark-mode only** by design. The obsidian palette is the sole appearance. There is no light mode toggle. This is an intentional brand decision, not a missing feature.

---

## 17. Testing Requirements

### 17.1 Unit Tests

- **Framework**: Vitest (fast, Vite-compatible)
- **Coverage Target**: 70% line coverage for utility functions, state management, and API layer
- **Key Areas**: `roleRouter.ts` (role mapping), `authStore.ts` (login/logout), `api.ts` (mock interceptors), data transformations

### 17.2 Component Tests

- **Framework**: React Testing Library + Vitest
- **Coverage**: All UI components (`Card`, `Button`, `Badge`, `RadialProgress`, `TiltCard`)
- **Focus**: Rendering, prop variants, accessibility attributes, interaction callbacks

### 17.3 Integration Tests

- **Framework**: Vitest + MSW (Mock Service Worker)
- **Coverage**: Page-level data fetching flows, form submissions, auth flow
- **Key Flows**: Login → redirect, Submit Activity → success, Verification Queue → approve

### 17.4 E2E Tests

- **Framework**: Playwright
- **Key Journeys**:
  - Student: Login → Dashboard → Submit Activity → Check Skills
  - Faculty: Login → Verification Queue → Approve Activity
  - Admin: Login → Moderation Queue → Action on Flag
  - Recruiter: Login → Discover → Search → View Profile
- **Cross-browser**: Chromium, Firefox, WebKit

### 17.5 Accessibility Tests

- **Tool**: axe-core (via @axe-core/playwright or jest-axe)
- **Scope**: Every page tested for WCAG 2.1 AA violations
- **Automated**: Run in CI pipeline on every PR

### 17.6 Mock Data Tests

- **Validation**: Ensure all mock datasets conform to TypeScript interfaces
- **Completeness**: Every API endpoint in `api.ts` mock interceptor has corresponding test data

### 17.7 Permission Tests

- **Scope**: Role-based route access validation
- **Cases**: Student cannot access `/app/admin/*`, Faculty cannot access `/app/recruiter/*`, etc.
- **Implementation**: Middleware-level tests + E2E navigation tests

---

## 18. Deployment Requirements

### 18.1 Local Development

```bash
# Prerequisites: Node.js 20+, pnpm or npm
cd synergy
npm install
npm run dev
# Frontend available at http://localhost:3000

# Backend (planned)
cd synergy-backend
npm install
npm run dev
# API available at http://localhost:5000

# AI Services (planned)
ollama pull qwen2.5:1.5b-instruct
ollama pull qwen2.5:3b-instruct
# Ollama API available at http://localhost:11434
```

### 18.2 Mock Mode

The frontend operates in **full mock mode** when the backend is unavailable. The `src/lib/api.ts` file contains `try/catch` interceptors that return static JSON data from `src/mock/*.ts` files for 15+ endpoints. This allows frontend development and demo without any backend dependency.

### 18.3 Environment Variables

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000/api/v1` | Backend API base URL |
| `DATABASE_URL` | — | PostgreSQL connection string |
| `REDIS_URL` | — | Redis connection string |
| `JWT_SECRET` | — | JWT signing secret |
| `OLLAMA_URL` | `http://localhost:11434` | Ollama API endpoint |
| `S3_ENDPOINT` | — | MinIO/S3 endpoint for file storage |
| `S3_BUCKET` | `synergy-evidence` | Evidence file bucket |

### 18.4 Production Deployment

- **Containerized**: Docker Compose for MVP (frontend, backend, postgres, redis, ollama, minio)
- **Build**: `npm run build` produces optimized Next.js output
- **Static Export**: Not viable — requires server-side rendering for auth guards
- **Reverse Proxy**: Nginx or Caddy with TLS termination
- **Health Checks**: `/api/health` endpoint on backend

### 18.5 Feature Flags

| Flag | Default | Purpose |
|---|---|---|
| `FF_AI_ENHANCE` | `true` | Enable/disable AI description enhancement |
| `FF_GHOST_MODE` | `false` | Enable Ghost Mode for students |
| `FF_ASK_LIST` | `false` | Enable Recruiter Ask-List Pipeline |
| `FF_EARLY_WARNING` | `false` | Enable Early Warning Radar |
| `FF_BULK_VERIFY` | `true` | Enable Bulk Matrix Verification |
| `FF_SKILL_DECAY` | `false` | Enable Skill Decay mechanic |

Feature flags stored in environment variables or database, checked at runtime.

---

## 19. Roadmap

### 19.1 MVP (Phase 1) — Fix the Core Loop

**Timeline**: 8-10 weeks

**Goal**: If students don't input data effortlessly and faculty don't verify it instantly, the intelligence layer will starve.

| Deliverable | Status |
|---|---|
| Landing page (all sections) | ✅ Complete |
| Login / Signup with role-based auth | ✅ Complete (mock mode) |
| Student Dashboard (Career Cockpit) | ✅ Complete (mock mode) |
| Submit Activity with AI Enhancement | ✅ Complete (mock mode) |
| Skill Ledger | ✅ Complete (mock mode) |
| Micro-Journaling with AI Drafting | ✅ UI Complete (mock mode) |
| One-Click Proof Export | ✅ UI Complete |
| Pathfinder AI | ✅ UI Complete (mock mode) |
| Mentor Discovery + Request Flow | ✅ Complete (mock mode) |
| AI Career Assistant | ✅ Complete (mock mode) |
| Faculty Verification Dashboard | ✅ Complete (mock mode) |
| Bulk Matrix Verification | ✅ UI Complete |
| Student Reports | ✅ Complete (mock mode) |
| Faculty Analytics | ✅ Complete (mock mode) |
| Admin Dashboard / Users / Moderation / Audit | ✅ Complete (mock mode) |
| Recruiter Discover | ✅ Complete (mock mode) |
| Messaging System | ✅ Complete (mock mode) |
| **Backend API (Node.js + Express + Prisma)** | ⬜ Not started |
| **PostgreSQL schema + migrations** | ⬜ Not started |
| **Ollama integration (Qwen 2.5)** | ⬜ Not started |
| **JWT authentication flow** | ⬜ Not started |
| **File upload (MinIO)** | ⬜ Not started |
| **Connect frontend to real API** | ⬜ Not started |

### 19.2 Phase 2 — The Intelligence Pivot

**Timeline**: 6-8 weeks after MVP

**Goal**: Once data is flowing, prove ROI to the Dean (saving at-risk students) and to Recruiters (zero-effort pipeline).

| Deliverable | Priority |
|---|---|
| Recruiter Ask-List Automation (backend + live matching) | Must Have |
| Early Warning Radar (prediction model + cohort detection) | Should Have |
| Curriculum-to-Industry Gap Detector | Must Have |
| Skill Decay & Momentum mechanic | Could Have |
| Quiet Nudge Engine | Should Have |
| Ghost Mode + Mental Health Mute | Could Have |
| Grit & Trajectory Scoring | Should Have |
| Evidence Anti-Fraud Detection (hashing + MiniLM) | Should Have |
| Department Health Scyld | Should Have |
| Content Moderation (toxic-bert) | Should Have |
| Real-time notifications (WebSocket) | Should Have |
| Command Palette (`⌘K`) | Could Have |

### 19.3 Phase 3 — God Mode / Moat Lock-in

**Timeline**: 6-12 weeks after Phase 2

**Goal**: Deploy the features that make Synergy irreplaceable. The system is now a living ecosystem.

| Deliverable |
|---|
| Invisible Effort Sync (GitHub, LeetCode, Figma integrations) |
| Pathfinder AI with real alumni data correlation |
| Butterfly Effect Simulator (curriculum sandbox) |
| Zero-Click Shortlisting (proactive recruiter outreach) |
| Alumni Vouch Network |
| Rescue Path (GPA override guidance) |
| Quiet Potential Vouch (faculty-to-recruiter hidden endorsement) |
| Persistent Verified Identity (public profile URLs) |
| Obsidian Talent Graph History (4-year correlation data) |
| Multi-institution federation |

---

## 20. Risks & Trade-offs

### 20.1 Technical Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Ollama LLM inference too slow on CPU | High | Medium | Default to rule-based fallbacks; offer GPU requirements doc |
| D3 Skill Graph performance with 1000+ nodes | Medium | High | Implement WebGL renderer (via `d3-force-3d`); lazy loading |
| Mock-to-real API migration breaks UI | High | High | Maintain strict TypeScript interfaces; integration test suite |
| AI hallucination in Career Assistant | Medium | Critical | Strict system prompt constraints; "I don't know" fallback; human review flag |
| PostgreSQL + pgvector scaling | Low | Medium | Index optimization; pagination everywhere; read replicas if needed |

### 20.2 Product Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Low student adoption (data entry fatigue) | High | Critical | Micro-journaling reduces friction; Invisible Effort Sync in Phase 3 |
| Faculty refuse to verify | Medium | Critical | Bulk Matrix Verification reduces burden to seconds; admin can reassign |
| Recruiter spam destroys student trust | Medium | High | Rate limiting, match-based reach-out tokens, student consent for identity reveal |
| Competitive leaderboard toxicity | High | High | **Decision: Do not build public competitive leaderboards.** Use Growth Velocity instead |
| Over-reliance on AI for career advice | Medium | High | AI constrained to structured data mapping, not open-ended dialogue |

### 20.3 Scope Trade-offs

| Decision | Rationale |
|---|---|
| **No light mode** | Dark mode is the brand. Reduces design surface area by 50%. Institutional premium feel. |
| **No video/audio calling** | Out of scope. Use existing tools (Zoom, Teams). Synergy is data infrastructure, not communication. |
| **No course content hosting** | Not an LMS. Synergy tracks outcomes, not inputs. |
| **No payment processing** | No financial transactions in MVP or Phase 2. |
| **No mobile app** | Responsive web first. Native apps only if institutional demand justifies it (Phase 3+). |

---

## 21. Open Questions

| # | Question | Impact | Owner |
|---|---|---|---|
| Q1 | Should alumni be a fully distinct role with their own portal, or a modifier on the Student role? | Data model, route structure | Product |
| Q2 | What is the university ID format and validation logic for signup? | Auth flow | Backend |
| Q3 | Should the Proof Export PDF use a university-branded template or a Synergy-branded one? | Brand, partnerships | Product + Design |
| Q4 | How should Skill Decay percentages be calculated? Linear decay or exponential? | Data model, UX | Product + Data Science |
| Q5 | What is the moderation escalation path? Admin → Super Admin → Legal? | Moderation workflow | Product + Legal |
| Q6 | Should recruiter accounts require admin approval or institutional invitation codes? | Auth, security | Product |
| Q7 | What is the maximum file upload size for evidence? How long is evidence retained? | Storage, cost | Infrastructure |
| Q8 | Should the Pathfinder AI roadmap be editable by students, or read-only? | UX, data integrity | Product |
| Q9 | How should multi-institution deployment work? Single instance or federated? | Architecture | Engineering |
| Q10 | Should verified skill scores be visible to other students, or only to faculty/recruiters? | Privacy, UX | Product |

---

## 22. Final Product Summary

Synergy is not a portal. It is not a dashboard. It is not a resume builder.

**Synergy is the institutional trust engine for student talent.**

When fully deployed, it creates a closed loop where:

1. **Students** submit evidence of what they can do — with zero friction through journaling and automatic effort sync.
2. **Faculty** verify that evidence in seconds — through AI-summarized bulk verification.
3. **The system** computes readiness scores, detects skill gaps, predicts at-risk trajectories, and matches talent to opportunity.
4. **Management** sees a live, mid-semester health dashboard of institutional employability — with the power to intervene before problems become permanent.
5. **Recruiters** discover pre-verified, pre-scored talent through persistent, passive pipelines — eliminating resume screening entirely.
6. **Administrators** govern the platform with automated moderation, comprehensive audit trails, and full user lifecycle control.

The data compounds over time. After 4 years, Synergy holds the exact correlation between freshman activities and senior job offers — an institutional asset that no competitor can replicate.

> *"It moves from 'Why should I use this?' to 'How did we ever run the university without it?'"*

---

*End of Document*
