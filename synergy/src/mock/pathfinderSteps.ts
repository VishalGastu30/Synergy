export interface PathNode {
  id: string;
  monthIndex: number; // 1-12
  status: "completed" | "current" | "future";
  title: string;
  objectives: string[];
  skillTargets: string[];
  recommendedResources: { title: string; type: "course" | "book" | "project"; url: string }[];
}

export const pathfinderSteps: Record<string, PathNode[]> = {
  "SRE at Cloudflare": [
    {
      id: "PN-001",
      monthIndex: 1,
      status: "completed",
      title: "Linux Internals & Scripting",
      objectives: ["Master shell scripting", "Understand process management & signals", "Configure basic firewall via iptables"],
      skillTargets: ["Bash", "Linux", "Networking Basics"],
      recommendedResources: [
        { title: "Linux Command Line", type: "book", url: "#" },
      ]
    },
    {
      id: "PN-002",
      monthIndex: 2,
      status: "completed",
      title: "Networking Deep Dive",
      objectives: ["TCP/IP handshakes & state", "DNS routing", "Subnetting and VPC configuration"],
      skillTargets: ["TCP/IP", "DNS", "BGP Basics"],
      recommendedResources: [
        { title: "TCP/IP Illustrated", type: "book", url: "#" },
      ]
    },
    {
      id: "PN-003",
      monthIndex: 3,
      status: "current",
      title: "Containerization & Orchestration",
      objectives: ["Write optimized Dockerfiles", "Deploy basic Kubernetes cluster", "Understand pods, services, ingress"],
      skillTargets: ["Docker", "Kubernetes"],
      recommendedResources: [
        { title: "K8s in Action", type: "book", url: "#" },
        { title: "Deploy Microservices Project", type: "project", url: "#" }
      ]
    },
    {
      id: "PN-004",
      monthIndex: 4,
      status: "future",
      title: "Infrastructure as Code",
      objectives: ["Provision AWS resources via Terraform", "Manage state remotely"],
      skillTargets: ["Terraform", "AWS"],
      recommendedResources: []
    },
    {
      id: "PN-005",
      monthIndex: 5,
      status: "future",
      title: "Observability & Monitoring",
      objectives: ["Setup Prometheus & Grafana", "Configure alert rules"],
      skillTargets: ["Prometheus", "Grafana", "Telemetry"],
      recommendedResources: []
    }
  ],
  "Frontend Engineer at Vercel": [
    {
      id: "PN-F1",
      monthIndex: 1,
      status: "current",
      title: "Advanced React Patterns",
      objectives: ["Master custom hooks", "Understand React compilation & reconciliation"],
      skillTargets: ["React", "Performance"],
      recommendedResources: []
    }
  ]
};
