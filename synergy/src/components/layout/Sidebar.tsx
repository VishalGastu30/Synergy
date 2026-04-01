"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ROLES, Role, getDashboardRoute } from "@/lib/roleRouter";
import { 
  LayoutDashboard, 
  FileText, 
  Award, 
  Users, 
  Settings, 
  ShieldCheck, 
  BarChart3, 
  Activity,
  UserCheck,
  Search,
  MessageSquare,
  Share2,
  BookOpen,
  Map,
  ListChecks,
  Radar,
  TrendingDown,
  LineChart,
  Briefcase
} from "lucide-react";
import { motion } from "framer-motion";

export default function Sidebar({ role }: { role: Role }) {
  const pathname = usePathname();

  const getLinks = () => {
    switch (role) {
      case ROLES.STUDENT:
        return [
          { href: "/app/student/dashboard", label: "Career Cockpit", icon: LayoutDashboard },
          { href: "/app/student/activity", label: "Submit Activity", icon: Activity },
          { href: "/app/student/skills", label: "My Skills", icon: Award },
          { href: "/app/student/export", label: "Proof Export", icon: Share2 },
          { href: "/app/student/journal", label: "Journal", icon: BookOpen },
          { href: "/app/student/path", label: "Pathfinder AI", icon: Map },
          { href: "/app/student/mentors", label: "Mentors", icon: Users },
          { href: "/app/student/assistant", label: "AI Assistant", icon: MessageSquare },
          { href: "/app/student/settings", label: "Settings", icon: Settings },
        ];
      case ROLES.FACULTY:
        return [
          { href: "/app/faculty/dashboard", label: "Verification Queue", icon: ShieldCheck },
          { href: "/app/faculty/verification", label: "Bulk Verification", icon: ListChecks },
          { href: "/app/faculty/reports", label: "Student Reports", icon: FileText },
          { href: "/app/faculty/analytics", label: "Analytics", icon: BarChart3 },
          { href: "/app/faculty/settings", label: "Settings", icon: Settings },
        ];
      case ROLES.MANAGEMENT:
        return [
          { href: "/app/management/dashboard", label: "Performance Overview", icon: LayoutDashboard },
          { href: "/app/management/skill-graph", label: "Skill Graph", icon: Activity },
          { href: "/app/management/analytics", label: "Global Analytics", icon: BarChart3 },
          { href: "/app/management/leaderboard", label: "Growth Velocity", icon: LineChart },
          { href: "/app/management/radar", label: "Early Warning Radar", icon: Radar },
          { href: "/app/management/gap-analysis", label: "Gap Analysis", icon: TrendingDown },
          { href: "/app/management/health", label: "Dept Health", icon: PulseIcon },
          { href: "/app/management/settings", label: "Settings", icon: Settings },
        ];
      case ROLES.ADMIN:
        return [
          { href: "/app/admin/dashboard", label: "Systems Overview", icon: LayoutDashboard },
          { href: "/app/admin/users", label: "User Management", icon: Users },
          { href: "/app/admin/moderation", label: "Moderation Queue", icon: ShieldCheck },
          { href: "/app/admin/audit-logs", label: "Audit Logs", icon: FileText },
          { href: "/app/admin/settings", label: "Settings", icon: Settings },
        ];
      default:
        return [];
    }
  };

  const navLinks = getLinks();
  const settingsHref = `/app/${role.toLowerCase()}/settings`;

  return (
    <div className="fixed inset-y-0 left-0 w-64 bg-obsidian-900 border-r border-obsidian-800 z-30 hidden md:flex flex-col">
      <div className="h-20 flex items-center px-8 border-b border-obsidian-800 shadow-sm">
        <Link href={getDashboardRoute(role)} className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-teal text-obsidian-900 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform shadow-[0_0_15px_rgba(212,163,115,0.4)]">
            S
          </div>
          <span className="text-xl font-display font-bold text-text-primary tracking-tight">
            Synergy
          </span>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto py-8 px-4 flex flex-col gap-1.5 custom-scrollbar">
        <p className="px-4 text-[10px] font-bold text-muted uppercase tracking-widest mb-3">
          {role} portal
        </p>

        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors group",
                isActive ? "text-text-primary font-bold" : "text-muted hover:text-text-primary hover:bg-obsidian-800 font-semibold"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gold/5 rounded-lg border border-gold/10"
                  initial={false}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-gold rounded-r-full shadow-[0_0_8px_rgba(212,163,115,0.8)]"
                  initial={false}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Icon className={cn("w-[18px] h-[18px] relative z-10 transition-colors", isActive ? "text-gold drop-shadow-[0_0_8px_rgba(212,163,115,0.5)]" : "text-muted group-hover:text-text-primary")} />
              <span className="relative z-10">{link.label}</span>
            </Link>
          );
        })}
        
        {/* Recruiter specific links (For demo purposes available to Management/Recruiter role if added) */}
        {(role as any) === "recruiter" || role === ROLES.MANAGEMENT ? (
          <>
            <div className="my-2 border-t border-obsidian-800" />
            <p className="px-4 text-[10px] font-bold text-muted uppercase tracking-widest mb-3 mt-2">
              Recruiter
            </p>
            <Link
              href="/app/recruiter/discover"
              className={cn(
                "relative flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors group font-semibold",
                pathname === "/app/recruiter/discover" ? "text-text-primary font-bold bg-teal/5 border border-teal/10" : "text-teal/80 hover:text-text-primary hover:bg-obsidian-800"
              )}
            >
              <Search className={cn("w-[18px] h-[18px] flex-shrink-0 transition-colors", pathname === "/app/recruiter/discover" ? "text-teal drop-shadow-[0_0_8px_rgba(107,144,128,0.5)]" : "text-teal/80 group-hover:text-teal")} />
              <span>Talent Engine</span>
            </Link>
            <Link
              href="/app/recruiter/ask-list"
              className={cn(
                "relative flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors group font-semibold",
                pathname === "/app/recruiter/ask-list" ? "text-text-primary font-bold bg-teal/5 border border-teal/10" : "text-teal/80 hover:text-text-primary hover:bg-obsidian-800"
              )}
            >
              <Briefcase className={cn("w-[18px] h-[18px] flex-shrink-0 transition-colors", pathname === "/app/recruiter/ask-list" ? "text-teal drop-shadow-[0_0_8px_rgba(107,144,128,0.5)]" : "text-teal/80 group-hover:text-teal")} />
              <span>Ask-List Pipeline</span>
            </Link>
          </>
        ) : null}
      </nav>

      <div className="p-4 border-t border-obsidian-800">
        <Link href={settingsHref} className="flex items-center gap-3 px-4 py-2.5 w-full rounded-lg text-sm font-semibold text-muted hover:text-text-primary hover:bg-obsidian-800 transition-colors group">
          <Settings className="w-[18px] h-[18px] group-hover:rotate-45 transition-transform" />
          Settings
        </Link>
      </div>
    </div>
  );
}

// Temporary pulse icon component until lucide is updated or standard icon used
function PulseIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
