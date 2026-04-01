export interface EarlyWarningCohort {
  id: string;
  name: string;
  studentCount: number;
  riskCategory: "critical" | "moderate" | "low";
  avgMomentumScore: number;
  momentumTrend: number[]; // Sparkline data points
  students: EarlyWarningStudent[];
  recommendedInterventions: Intervention[];
}

export interface EarlyWarningStudent {
  id: string;
  name: string;
  avatarUrl?: string;
  department: string;
  riskScore: number; // 0-100, higher is worse
  momentumTrend: "up" | "down" | "flat";
  lastActive: string;
  missedDeadlines: number;
}

export interface Intervention {
  id: string;
  title: string;
  description: string;
  actionKey: string;
}

export const earlyWarningCohorts: EarlyWarningCohort[] = [
  {
    id: "COH-A1",
    name: "CS Juniors - Cloud Track",
    studentCount: 42,
    riskCategory: "critical",
    avgMomentumScore: 34,
    momentumTrend: [75, 72, 65, 58, 45, 34],
    students: [
      { id: "STU-101", name: "Rajat Verma", department: "CS", riskScore: 88, momentumTrend: "down", lastActive: "14 days ago", missedDeadlines: 3 },
      { id: "STU-102", name: "Simran Kaur", department: "CS", riskScore: 82, momentumTrend: "down", lastActive: "12 days ago", missedDeadlines: 2 },
      { id: "STU-103", name: "David Chen", department: "CS", riskScore: 75, momentumTrend: "flat", lastActive: "8 days ago", missedDeadlines: 1 },
    ],
    recommendedInterventions: [
      { id: "INT-1", title: "Cloud Engineering Workshop", description: "Schedule a mandatory catch-up workshop focusing on core AWS fundamentals.", actionKey: "schedule_workshop" },
      { id: "INT-2", title: "Automated Check-in", description: "Trigger an empathetic automated check-in via the Nudge Engine.", actionKey: "trigger_nudge" }
    ]
  },
  {
    id: "COH-B2",
    name: "Design Sophomores - UI",
    studentCount: 28,
    riskCategory: "moderate",
    avgMomentumScore: 65,
    momentumTrend: [80, 82, 78, 71, 68, 65],
    students: [
      { id: "STU-201", name: "Ananya Patel", department: "Design", riskScore: 60, momentumTrend: "down", lastActive: "5 days ago", missedDeadlines: 0 },
      { id: "STU-202", name: "Marcus Johnson", department: "Design", riskScore: 55, momentumTrend: "flat", lastActive: "3 days ago", missedDeadlines: 1 },
    ],
    recommendedInterventions: [
      { id: "INT-3", title: "Figma File Review", description: "Assign mentors to review recent Figma project files and unblock students.", actionKey: "assign_mentors" }
    ]
  },
  {
    id: "COH-C3",
    name: "IT Seniors - Security",
    studentCount: 55,
    riskCategory: "low",
    avgMomentumScore: 88,
    momentumTrend: [85, 86, 88, 87, 89, 88],
    students: [
      { id: "STU-301", name: "Priya Sharma", department: "IT", riskScore: 20, momentumTrend: "up", lastActive: "1 hour ago", missedDeadlines: 0 },
    ],
    recommendedInterventions: []
  }
];
