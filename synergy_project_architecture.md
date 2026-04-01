# Synergy Project Architecture & Context Sweep Complete Deep Scan

This document contains a comprehensive, bottom-up architectural overview of the entire Synergy platform ecosystem. Due to the offline nature of the primary backend server, the application relies heavily on mock interceptors for data connectivity while retaining production-ready components and a premium UI workflow.

---

## 1. Project Overview & Tech Stack

**Synergy** is a comprehensive, role-based educational and career-readiness platform connecting Students, Faculty, Management, Administration, and Recruiters.

- **Framework**: Next.js 16.1.6 (App Router with Turbopack)
- **Language**: TypeScript and React 19
- **Styling**: Tailwind CSS v4 alongside a custom "Ember Obsidian" design system (using custom variables `--color-obsidian-900`, `--color-gold`, `--color-tealGold`).
- **State Management**: `zustand` (`src/store/authStore.ts`) for persisting user sessions and authentication logic via `localStorage`.
- **Animations**: heavily leverages `framer-motion` for page transitions (`AnimatePresence`), micro-interactions, lists, and 3D card tilt effects.
- **Data Visualization**: `recharts` for standard graphs (Line, Bar, Radar, Pie) and `d3.js` for complex relational node-link graphs.
- **Icons**: `lucide-react` across the board.

---

## 2. Directory Structure Core

```
synergy/
├── package.json               # Dependencies and scripts (Next 16, React 19, Tailwind 4)
└── src/
    ├── app/                   # Next.js App Router (Pages, Layouts)
    │   ├── globals.css        # Global Tailwind & Theme config
    │   ├── login/             # Authentication Pages
    │   ├── signup/            # Onboarding
    │   ├── landing/           # Public Landing pages
    │   └── app/               # Authenticated Role Portals
    │       ├── student/       # (Dashboard, Activity, Skills, Mentors, Assistant)
    │       ├── faculty/       # (Dashboard, Analytics, Reports)
    │       ├── management/    # (Dashboard, Analytics, Skill-Graph, Leaderboard)
    │       ├── admin/         # (Dashboard, Users, Moderation, Audit-Logs)
    │       ├── recruiter/     # (Discover)
    │       └── messages/      # (Global Messaging System)
    ├── components/
    │   ├── layout/            # Core shell (AppShell, Sidebar, Topbar, Notifications)
    │   ├── ui/                # Base Components (Card, Button, Badge, Avatar, Progress, Tilt)
    │   ├── charts/            # Recharts Wrappers (SkillRadarChart)
    │   └── dashboard/         # Shared dashboard fragments (ProfileCompletionBar)
    ├── lib/
    │   ├── api.ts             # Central API fetch wrapper + Mock Interceptors
    │   ├── roleRouter.ts      # ROLES Enum and Route Directors
    │   └── utils.ts           # tailwind-merge / clsx helper (cn)
    ├── store/
    │   └── authStore.ts       # Zustand User Session Management
    └── mock/                  # Fallback JSON datasets for offline-mode
        ├── analytics.ts       # Platform growth, heatmaps
        ├── chatMessages.ts    # Mentor/Mentee conversations
        ├── signups.ts         # Role approval queues
        ├── skillGraph.ts      # D3 Force Node definitions
        └── students.ts        # Talent pool for Leaderboard/Discover
```

---

## 3. Configuration & Core Utilities

### `src/store/authStore.ts`
Zustand-powered global state hook (`useAuthStore`). Controls `user: UserSession | null` and `isAuthenticated` boolean. Saves JSON to `localStorage` under `synergy-auth`.

### `src/lib/roleRouter.ts`
Defines the `ROLES` object (`STUDENT, FACULTY, MANAGEMENT, ADMIN, RECRUITER`). Offers a `getDashboardRoute(role)` function mapping each role to their respective landing dashboard (`/app/student/dashboard`, etc.).

### `src/lib/api.ts`
The universal network fetch wrapper. It prefixes routes mapped to `NEXT_PUBLIC_API_URL` (expected `http://localhost:5000/api/v1`).
- Contains an extensive `try-catch` mock interceptor handling over 15+ mapped endpoints returning mock data instead of crashing when backend connections fail.

---

## 4. Global UI Components & Layouts

### Shell Navigation (`src/components/layout/`)
- **AppShell**: Client component wrapping all `/app/*` routes. Enforces the Auth Guard (redirects to `/login`). Controls the standard left sidebar + topbar responsive grid layout with a bottom-right `AchievementToast`.
- **Sidebar**: The contextual navigator. Reads the user's current `role` prop, returning a different set of routes and `lucide` icons per persona. Uses a `framer-motion` layoutId to animate the active tab indicator.
- **Topbar**: Sticky global header. Contains a dummy search bar, the `NotificationBell`, and the User Avatar drop-down for Settings/Logout.
- **NotificationBell**: Polls the `/notifications` endpoint every 30 seconds. Animates a dropdown list displaying unseen messages. Marks messages read via `PATCH`.

### Reusable UI (`src/components/ui/`)
All elements utilize the custom Ember Obsidian tailwind theme:
- **Card**: Box container with an optional `hoverEffect` (adds negative Y transformation and a gold shadow).
- **Button**: Handles variants (`primary, secondary, outline, ghost, danger`) using framer-motion micro-scales on hover/tap.
- **Badge**: Tiny layout pills for statuses (`success, error, info, default, gold, teal`).
- **Avatar**: Abstracted image or fallback initials circle.
- **RadialProgress**: Animated SVG circular progress bar (e.g., student readiness score display).
- **TiltCard**: Advanced framer-motion `useSpring` powered 3D tilt hover card used heavily in discovery and mentor lists.
- **AchievementToast**: A global fixed pop-up at the bottom right polling `/achievements/mine/unseen` for "Achievement Unlocked" notifications.

---

## 5. Portal Details & Features Breakdown

Each route under `/src/app/app/` corresponds to a persona-specific layout and utility suite.

### A. Student Portal (`/app/student`)
The primary experience for learners interacting with the platform.

1. **Dashboard (`/dashboard/page.tsx`)**
   - The "Career Cockpit". Fetches top-down data.
   - Contains 4 core metric cards: Readiness Score (RadialProgress), Verified Activities, Growth Trajectory trend, and Target Role Match.
   - Displays a custom layout Recharts `SkillRadarChart`.
   - Renders a "Top Assessed Skills" checklist, "Recent Verified Activity" slice, a statically "Recommended Mentor" card, and an AI chat-insight preview box.
2. **Submit Activity (`/activity/page.tsx`)**
   - Complex dual-column data entry form. 
   - Captures Title, Type, Date, Description, Collaborators, Links.
   - Includes an **"Enhance with AI"** button triggering `/ai/enhance-description` to clean up text magically. 
   - Mock integration flips to a full-screen Success State graphic.
3. **Skills (`/skills/page.tsx`)**
   - "Skill Ledger". Displays verified capabilities powered by faculty activities. 
   - Lists rows of skills with internal progress bars scaling `0-100%` proficiency.
4. **Mentors (`/mentors/page.tsx`)**
   - Discovers industry leaders via `TiltCard` components showing photo, company, role, domains, and a Match Score badge.
   - Tapping Request Mentorship opens a modal with a 500-character "intro box" to dispatch invites.
5. **AI Assistant (`/assistant/page.tsx`)**
   - "Career Assistant" full-screen chat view. 
   - Displays sender bubbles (User vs AI). Shows animated "typing indicators" using framer-motion pulses before rendering simulated LLM responses via `/ai/chat`. Quick-prompt suggestion pills included.

### B. Faculty Portal (`/app/faculty`)
The gatekeepers responsible for validating student outputs.

1. **Verification Dashboard (`/dashboard/page.tsx`)**
   - Shows two primary side-by-side queue columns.
   - **Column 1:** Student Sign-ups (Verifying accounts and university IDs). 
   - **Column 2:** Activity Submissions (Verifying actual skill activities with evidence links). Includes manual Reject / Approve actions.
   - Contains a warning banner for "deadlines" approaching on pending revisions.
2. **Student Reports (`/reports/page.tsx`)**
   - Detailed visual directory of students. Includes quick search and filters.
   - Rows show Avatar, Department, Verified/Pending logs, Readiness Progress Bars, and overall Status Badges.
3. **Analytics (`/analytics/page.tsx`)**
   - Shows cohort learning metrics. Pie charts for "Aggregate Readiness Score".
   - Bar Chart mapping "Learning Velocity" (Cohort vs Global).
   - "Skill Gaps Identified" list visualizing Critical/Moderate shortfalls with red/gold warnings.
   - Trending Skills tabular breakdown.

### C. Management Portal (`/app/management`)
High-level overview for Deans / Administrators shaping the curriculum.

1. **Performance Dashboard (`/dashboard/page.tsx`)**
   - 4 Global Stats blocks (Students, Active Departments, Readiness).
   - **University Growth Trajectory**: Recharts line chart mapping overall readiness over 6 months.
   - **Department Heatmap**: List showing React/Python/ML spread amongst different departments.
   - Contains Faculty approval queues and a "Mentor Excellence Leaderboard". 
2. **Global Analytics (`/analytics/page.tsx`)**
   - Export-ready data center. Acquisition Growth (Line Graph) and Department Readiness Scores (Horizontal Bar Graph).
3. **Pinnacle Feature: Skill Graph (`/skill-graph/page.tsx`)**
   - Massive **D3.js Interactive Force Simulation Graph**.
   - Pulls nodes and edges from `mock/skillGraph.ts` mapping relational dependencies between "Skills" (Gold) and "Students" (Teal). Fully draggable, physics-based SVG canvas representing the university's collective intelligence.
4. **Leaderboard (`/leaderboard/page.tsx`)**
   - Ranked list of top performers mapping rank number, student info, verified project count, and specific skill score.

### D. Admin Portal (`/app/admin`)
Platform health and technical operations control room.

1. **Systems Dashboard (`/dashboard/page.tsx`)**
   - 4 System health boxes displaying platform traffic and uptime.
   - Contains a simulated terminal block for "Recent System Logs" catching automated auth requests, ML scan flags, and SSL renewals.
   - Management Approvals Queue.
2. **User Management (`/users/page.tsx`)**
   - Directory controlling system access. 
   - Shows Status (Active/Banned/Offline).
   - Embedded framer-motion submenu per user for "Edit", "Change Role", and "Ban User" actions.
3. **Moderation Queue (`/moderation/page.tsx`)**
   - Automated content flag review center. Displays items tagged Critical/Medium/Info (e.g., NLP flag for hate speech, Computer vision flag for bad avatar, PII exposure detector). Actions to dismiss or execute bans. Animated "Queue is Clear" success states.
4. **Audit Logs (`/audit-logs/page.tsx`)**
   - Complex full height mock Terminal rendering. Includes filters and text highlighting mapping `INFO`, `WARN`, `SYS`, `HEARTBEAT`, and `POLL` events into a scrollable server UI.

### E. Recruiter Engine (`/app/recruiter`)
The gateway for external partners discovering talent.

1. **Discover (`/discover/page.tsx`)**
   - A highly polished two-pane search directory.
   - **Left Pane:** Filterable, searchable list of candidate cards mapping name, department, and direct "Suitability Match %".
   - **Right Pane:** The Deep Dive. Large visually complex profile view mapping a large Avatar, composite Rank / Suitability scores, a list of Verified Skills badges, Growth & Analytics learning velocity bars, and an "Evidence Portfolio" showing exact verified projects backing up their claims clicking through to proof.

### F. Global Systems (`/app/messages`)
- **Messaging App (`/messages/page.tsx`)**: Global dedicated instant messaging view shared across all roles (primarily Mentor-Mentee). Left sidebar lists active chats displaying online/offline/pending tags. Right view is a full chat conversation history with standard block layouts. Detects if a student has used their 1 "introduction request" limits locking input until accepted.

---

### End of Scan Details
The architecture is fundamentally robust. The routing uses folder structure appropriately separated by persona (`/app/[role]/`). The design language relies on strict usage of `obsidian`, `gold`, and `teal-gold` colors to reinforce a premium, dark-mode aesthetic.

**Current Major Blocker**:
Connections to `localhost:4000/localhost:5000` are entirely intercepted by the frontend `src/lib/api.ts` `try/catch` failovers returning static JSON. Code is fully staged to flip the flip when the backend logic and database are deployed.
