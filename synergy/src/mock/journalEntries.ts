export interface AIDraft {
  title: string;
  description: string;
  suggestedSkills: string[];
}

export interface JournalEntry {
  id: string;
  week: string;
  dateStr: string;
  rawText: string;
  aiDraft: AIDraft | null;
  status: "drafted" | "submitted" | "verified";
}

export const mockJournalEntries: JournalEntry[] = [
  {
    id: "JRN-001",
    week: "Week 12",
    dateStr: "Oct 24 - Oct 30, 2025",
    rawText: "This week I finally got my head around Docker. I managed to containerize the Node backend and connect it to a Postgres container using docker-compose. It was tricky getting the networking right, but now it spins up with one command.",
    aiDraft: {
      title: "Docker Containerization of Full-Stack App",
      description: "Successfully containerized a Node.js backend and PostgreSQL database using Docker Compose, establishing proper internal network communication.",
      suggestedSkills: ["Docker", "Docker Compose", "Node.js", "PostgreSQL"]
    },
    status: "drafted"
  },
  {
    id: "JRN-002",
    week: "Week 11",
    dateStr: "Oct 17 - Oct 23, 2025",
    rawText: "Mostly theory this week. Read about event loops and async/await performance in JS. Wrote a few small scripts to test Promise.all speeds vs sequential fetching.",
    aiDraft: null,
    status: "drafted"
  },
  {
    id: "JRN-003",
    week: "Week 10",
    dateStr: "Oct 10 - Oct 16, 2025",
    rawText: "Built the auth flow using JWT and bcrypt. Storing tokens in HTTP-only cookies now instead of local storage for better security.",
    aiDraft: {
      title: "Secure Authentication API Implementation",
      description: "Implemented a secure authentication flow utilizing JWT for session management and bcrypt for password hashing, leveraging HTTP-only cookies to mitigate XSS vulnerabilities.",
      suggestedSkills: ["Authentication", "JWT", "Cybersecurity", "API Development"]
    },
    status: "verified"
  }
];
