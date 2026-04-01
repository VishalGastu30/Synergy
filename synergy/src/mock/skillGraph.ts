export const nodes = [
  // Core Engineering
  { id: "React", group: "skill", radius: 25 },
  { id: "NodeJS", group: "skill", radius: 22 },
  { id: "Python", group: "skill", radius: 30 },
  { id: "TypeScript", group: "skill", radius: 24 },
  { id: "Java", group: "skill", radius: 20 },
  { id: "Go", group: "skill", radius: 18 },

  // Data & ML
  { id: "Machine Learning", group: "skill", radius: 28 },
  { id: "Data Engineering", group: "skill", radius: 18 },
  { id: "SQL", group: "skill", radius: 26 },
  { id: "PyTorch", group: "skill", radius: 16 },

  // Cloud & DevOps
  { id: "AWS", group: "skill", radius: 27 },
  { id: "Docker", group: "skill", radius: 23 },
  { id: "Kubernetes", group: "skill", radius: 19 },
  { id: "CI/CD", group: "skill", radius: 21 },
  { id: "Terraform", group: "skill", radius: 15 },

  // Design
  { id: "UI/UX", group: "skill", radius: 22 },
  { id: "Figma", group: "skill", radius: 25 },
  { id: "Design Systems", group: "skill", radius: 17 },
  
  // Students
  { id: "Rahul", group: "student", radius: 10 },
  { id: "Neha", group: "student", radius: 10 },
  { id: "Aditi", group: "student", radius: 10 },
  { id: "Karan", group: "student", radius: 10 },
  { id: "Vikram", group: "student", radius: 10 },
  { id: "Priya", group: "student", radius: 10 },
  { id: "Sarah", group: "student", radius: 10 },
  { id: "Omar", group: "student", radius: 10 },
];

export const edges = [
  { source: "Rahul", target: "React", value: 3 },
  { source: "Rahul", target: "NodeJS", value: 2 },
  { source: "Rahul", target: "Machine Learning", value: 3 },
  { source: "Rahul", target: "Python", value: 3 },
  { source: "Rahul", target: "Docker", value: 1 },
  
  { source: "Neha", target: "Python", value: 4 },
  { source: "Neha", target: "Machine Learning", value: 2 },
  { source: "Neha", target: "AWS", value: 2 },
  { source: "Neha", target: "SQL", value: 3 },
  
  { source: "Aditi", target: "UI/UX", value: 5 },
  { source: "Aditi", target: "Figma", value: 4 },
  { source: "Aditi", target: "Design Systems", value: 3 },
  { source: "Aditi", target: "React", value: 1 },
  
  { source: "Karan", target: "Python", value: 3 },
  { source: "Karan", target: "SQL", value: 4 },
  { source: "Karan", target: "Data Engineering", value: 3 },
  { source: "Karan", target: "AWS", value: 2 },

  { source: "Vikram", target: "Python", value: 2 },
  { source: "Vikram", target: "Docker", value: 2 },
  { source: "Vikram", target: "React", value: 1 },

  { source: "Priya", target: "TypeScript", value: 4 },
  { source: "Priya", target: "React", value: 4 },
  { source: "Priya", target: "NodeJS", value: 3 },
  { source: "Priya", target: "CI/CD", value: 2 },

  { source: "Sarah", target: "Java", value: 3 },
  { source: "Sarah", target: "Go", value: 2 },
  { source: "Sarah", target: "Kubernetes", value: 1 },

  { source: "Omar", target: "Machine Learning", value: 4 },
  { source: "Omar", target: "PyTorch", value: 3 },
  { source: "Omar", target: "Python", value: 5 },
];
