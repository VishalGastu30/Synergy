export interface Student {
  id: string;
  name: string;
  email: string;
  department: string;
  year: number;
  skills: string[];
  skillScore: number;
  avatarUrl?: string;
  
  // NEW Intelligence Fields
  skillDecay: { 
    [skillName: string]: { 
      percentage: number; 
      lastExercised: string; 
      status: 'active' | 'cooling' | 'cold' 
    } 
  };
  gritVelocity: number; // 0-100 score indicating derivative of learning
  trajectoryScore: number;
  missingSkills: string[];
  ghostMode: boolean;
  mutedAlerts: boolean;
}

export const students: Student[] = [
  {
    id: "STU-001",
    name: "Rahul Sharma",
    email: "student@synergy.edu", // Demo credentials
    department: "Computer Science",
    year: 3,
    skills: ["React", "Node.js", "Machine Learning", "Python"],
    skillScore: 78,
    avatarUrl: "https://i.pravatar.cc/150?u=rahul",
    skillDecay: {
      "React": { percentage: 95, lastExercised: "2 days ago", status: "active" },
      "Node.js": { percentage: 60, lastExercised: "3 weeks ago", status: "cooling" },
      "Python": { percentage: 20, lastExercised: "4 months ago", status: "cold" }
    },
    gritVelocity: 85,
    trajectoryScore: 92,
    missingSkills: ["Docker", "Kubernetes"],
    ghostMode: false,
    mutedAlerts: false
  },
  {
    id: "STU-002",
    name: "Aditi Desai",
    email: "aditi@synergy.edu",
    department: "Information Technology",
    year: 4,
    skills: ["UI/UX", "Figma", "Frontend Development"],
    skillScore: 84,
    avatarUrl: "https://i.pravatar.cc/150?u=aditi",
    skillDecay: {
      "Figma": { percentage: 98, lastExercised: "today", status: "active" },
      "Frontend Development": { percentage: 80, lastExercised: "1 week ago", status: "active" }
    },
    gritVelocity: 70,
    trajectoryScore: 88,
    missingSkills: ["React", "Design Systems"],
    ghostMode: false,
    mutedAlerts: false
  },
  {
    id: "STU-003",
    name: "Karan Patel",
    email: "karan@synergy.edu",
    department: "Data Engineering",
    year: 2,
    skills: ["SQL", "AWS", "Python"],
    skillScore: 65,
    skillDecay: {
      "SQL": { percentage: 70, lastExercised: "2 weeks ago", status: "cooling" },
      "AWS": { percentage: 40, lastExercised: "2 months ago", status: "cold" }
    },
    gritVelocity: 45,
    trajectoryScore: 60,
    missingSkills: ["Data Pipelines", "BigQuery"],
    ghostMode: true,
    mutedAlerts: true
  },
  {
    id: "STU-004",
    name: "Neha Gupta",
    email: "neha@synergy.edu",
    department: "Computer Science",
    year: 3,
    skills: ["C++", "Algorithms", "System Design"],
    skillScore: 92,
    avatarUrl: "https://i.pravatar.cc/150?u=neha",
    skillDecay: {
      "C++": { percentage: 99, lastExercised: "today", status: "active" },
      "System Design": { percentage: 85, lastExercised: "1 week ago", status: "active" }
    },
    gritVelocity: 95,
    trajectoryScore: 98,
    missingSkills: ["Cloud Architecture"],
    ghostMode: false,
    mutedAlerts: false
  },
  {
    id: "STU-005",
    name: "Vikram Singh",
    email: "vikram@synergy.edu",
    department: "Electronics",
    year: 4,
    skills: ["IoT", "Embedded C", "Circuit Design"],
    skillScore: 71,
    skillDecay: {
      "IoT": { percentage: 65, lastExercised: "3 weeks ago", status: "cooling" },
      "Circuit Design": { percentage: 88, lastExercised: "4 days ago", status: "active" }
    },
    gritVelocity: 55,
    trajectoryScore: 75,
    missingSkills: ["PCB Layouts"],
    ghostMode: false,
    mutedAlerts: false
  }
];
