export interface CandidateMatch {
  studentId: string;
  name: string;
  avatarUrl?: string;
  department: string;
  matchPercentage: number;
}

export interface RecruiterAsk {
  id: string;
  title: string;
  company: string;
  requiredSkills: string[];
  matchThreshold: number; // 0-100%
  activeMatches: number;
  candidates: CandidateMatch[];
}

export const activeAsks: RecruiterAsk[] = [
  {
    id: "ASK-101",
    title: "Junior Site Reliability Engineer",
    company: "Cloudflare",
    requiredSkills: ["Linux", "Kubernetes", "Go", "Python", "Docker"],
    matchThreshold: 85,
    activeMatches: 12,
    candidates: [
      { studentId: "STU-001", name: "Rahul Sharma", department: "Computer Science", matchPercentage: 92 },
      { studentId: "STU-004", name: "Neha Gupta", department: "Computer Science", matchPercentage: 88 }
    ]
  },
  {
    id: "ASK-102",
    title: "Frontend Developer (Design Systems)",
    company: "Vercel",
    requiredSkills: ["React", "TypeScript", "Tailwind CSS", "Figma", "Accessibility"],
    matchThreshold: 80,
    activeMatches: 8,
    candidates: [
      { studentId: "STU-002", name: "Aditi Desai", department: "Information Technology", matchPercentage: 89 },
      { studentId: "STU-882", name: "Samir Raj", department: "Design", matchPercentage: 83 }
    ]
  },
  {
    id: "ASK-103",
    title: "Data Engineer Analyst",
    company: "Snowflake",
    requiredSkills: ["SQL", "Python", "Airflow", "Data Warehousing", "AWS"],
    matchThreshold: 90,
    activeMatches: 3,
    candidates: [
      { studentId: "STU-003", name: "Karan Patel", department: "Data Engineering", matchPercentage: 91 }
    ]
  }
];
