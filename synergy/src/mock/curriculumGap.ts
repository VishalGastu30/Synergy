export interface GapInsight {
  headline: string;
  description: string;
}

export interface CurriculumGap {
  id: string;
  skill: string;
  category: string;
  recruiterDemand: number; // 0-100%
  studentCoverage: number; // 0-100%
  severity: "critical" | "moderate" | "low";
  suggestedAction: string;
}

export const gapInsights: GapInsight = {
  headline: "70% of recruiters want Kubernetes; only 4% of our seniors have it verified.",
  description: "There is a severe disconnect between current industry deployment standards and our cloud computing syllabus."
};

export const curriculumGaps: CurriculumGap[] = [
  {
    id: "GAP-001",
    skill: "Kubernetes",
    category: "Cloud / DevOps",
    recruiterDemand: 70,
    studentCoverage: 4,
    severity: "critical",
    suggestedAction: "Integrate CKA certification basics into Cloud Engineering 301."
  },
  {
    id: "GAP-002",
    skill: "GraphQL",
    category: "API Design",
    recruiterDemand: 55,
    studentCoverage: 15,
    severity: "critical",
    suggestedAction: "Add a 2-week GraphQL module to Advanced Web Development."
  },
  {
    id: "GAP-003",
    skill: "System Design",
    category: "Architecture",
    recruiterDemand: 85,
    studentCoverage: 40,
    severity: "moderate",
    suggestedAction: "Implement mandatory mock system design interviews for Seniors."
  },
  {
    id: "GAP-004",
    skill: "PyTorch",
    category: "Machine Learning",
    recruiterDemand: 60,
    studentCoverage: 35,
    severity: "moderate",
    suggestedAction: "Transition from pure TensorFlow to dual-framework projects."
  },
  {
    id: "GAP-005",
    skill: "React",
    category: "Frontend",
    recruiterDemand: 90,
    studentCoverage: 85,
    severity: "low",
    suggestedAction: "Continue current curriculum; syllabus is aligned."
  }
];
