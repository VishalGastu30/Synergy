"use client";

import { useAuthStore } from "@/store/authStore";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { api } from "@/lib/api";
import { SkillRadarChart } from "@/components/charts/SkillRadarChart";
import { ProfileCompletionBar } from "@/components/dashboard/ProfileCompletionBar";
import { Activity, Target, TrendingUp, Compass, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { RadialProgress } from "@/components/ui/RadialProgress";

export default function StudentDashboard() {
  const user = useAuthStore((s) => s.user);
  
  const [dashboard, setDashboard] = useState<any>(null);
  const [recentActivity, setRecentActivity] = useState<any>(null);

  useEffect(() => {
    // Top-down dashboard aggregator
    api.get('/student/dashboard')
      .then(res => setDashboard(res))
      .catch(() => {});

    // Recent activities (we just grab the first one)
    api.get('/activities')
      .then(res => {
         if (res && res.length > 0) setRecentActivity(res[0]);
      })
      .catch(() => {});
  }, []);

  if (!dashboard) {
    return <div className="p-10 text-center text-muted font-medium">Loading your career cockpit...</div>;
  }

  const {
      readiness_score,
      target_role,
      verified_activities,
      growth_trajectory,
      radar_data,
      recommended_mentor,
      ai_insight
  } = dashboard;

  return (
    <div className="space-y-6 lg:space-y-10">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight">Career Cockpit</h1>
          <p className="text-muted font-medium">Welcome back, {user?.name}. Here's your career progress snapshot.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/app/student/activity" className="inline-flex items-center justify-center h-10 px-4 rounded-lg bg-gold text-obsidian-900 font-bold hover:bg-gold-soft hover:shadow-[0_0_15px_rgba(212,163,115,0.4)] transition-all">
            Log Activity
          </Link>
          <Link href="/app/student/assistant" className="inline-flex items-center justify-center h-10 px-4 rounded-lg bg-teal/10 text-teal border border-teal/20 font-bold hover:bg-teal/20 transition-colors gap-2 hover:shadow-[0_0_15px_rgba(107,144,128,0.2)]">
            Ask AI Assistant
          </Link>
        </div>
      </div>

      <ProfileCompletionBar />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card p-6 flex flex-col justify-between items-center text-center group" hoverEffect>
          <RadialProgress value={readiness_score} label={`${readiness_score}`} sublabel={`Top ${dashboard.top_percentile}%`} color="gold" size={130} />
          <p className="text-muted text-sm font-semibold mt-4 group-hover:text-gold transition-colors">Skill Readiness Score</p>
        </Card>

        <Card className="glass-card p-6 flex flex-col justify-between group" hoverEffect>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center text-teal shadow-[0_4px_10px_rgba(107,144,128,0.1)] group-hover:scale-110 transition-transform">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div>
            <p className="text-muted text-sm font-medium mb-1 uppercase tracking-wider text-[10px]">Verified Activities</p>
            <h3 className="text-3xl font-bold text-text-primary">{verified_activities}</h3>
          </div>
        </Card>

        <Card className="glass-card p-6 flex flex-col justify-between group" hoverEffect>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold shadow-[0_4px_10px_rgba(212,163,115,0.1)] group-hover:scale-110 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
            {growth_trajectory === 'Rising' && <Badge variant="success">Rising Trend</Badge>}
          </div>
          <div>
            <p className="text-muted text-sm font-medium mb-1 uppercase tracking-wider text-[10px]">Growth Trajectory</p>
            <h3 className="text-xl font-bold text-text-primary">{growth_trajectory}</h3>
          </div>
        </Card>

        <Card className="glass-card p-6 flex flex-col justify-between group" hoverEffect>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center text-teal shadow-[0_4px_10px_rgba(107,144,128,0.1)] group-hover:scale-110 transition-transform">
              <Compass className="w-5 h-5" />
            </div>
          </div>
          <div>
            <p className="text-muted text-sm font-medium mb-1 uppercase tracking-wider text-[10px]">Target Role Match</p>
            <h3 className="text-xl font-bold text-text-primary max-w-full truncate">{target_role}</h3>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10">
        
        {/* Left Column - Large visual or chart */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-card p-6 min-h-[400px]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-text-primary">Skill Analysis Radar</h2>
              <Badge variant="gold">Real-time</Badge>
            </div>
            <div className="h-64 flex items-center justify-center bg-obsidian-900 rounded-xl border border-obsidian-750/50 shadow-inner">
               {radar_data.length > 0 ? (
                 <SkillRadarChart data={radar_data} height={280} />
               ) : (
                 <div className="text-center p-6 text-muted">
                   <p className="font-medium">Complete an activity to reveal your radar.</p>
                 </div>
               )}
            </div>
          </Card>

          <Card className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-text-primary">Recent Verified Activity</h2>
              <Link href="/app/student/activity" className="text-sm font-semibold text-gold hover:text-gold-soft hover:underline flex items-center transition-colors">
                View All <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
            {recentActivity ? (
              <div className="flex gap-4 items-start p-5 rounded-xl bg-obsidian-800 border border-obsidian-750/80 shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:border-gold/30 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold shrink-0 group-hover:bg-gold/20 transition-colors">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary text-lg">{recentActivity.title}</h4>
                  <p className="text-[11px] font-bold text-muted mb-2 uppercase tracking-wider">{recentActivity.activity_type?.name || recentActivity.type} • {new Date(recentActivity.start_date || recentActivity.date).toLocaleDateString()}</p>
                  <p className="text-sm text-muted leading-relaxed">{recentActivity.description}</p>
                </div>
              </div>
            ) : (
              <p className="text-muted text-sm font-medium">No recent activities logged.</p>
            )}
          </Card>
        </div>

        {/* Right Column - Top skills and mentor matches */}
        <div className="space-y-6">
          <Card className="glass-card p-6">
            <h2 className="text-lg font-semibold text-text-primary mb-4">Top Assessed Skills</h2>
            <div className="flex flex-wrap gap-2">
              {dashboard.top_skills.length > 0 ? dashboard.top_skills.map((skill: any) => (
                <span key={skill.name} className="px-3 py-1.5 rounded-lg bg-obsidian-800 border border-obsidian-750/80 text-sm text-text-primary font-medium hover:border-gold/50 cursor-default transition-colors">
                  {skill.name}
                </span>
              )) : (
                <p className="text-sm text-muted font-medium">No skills assessed yet.</p>
              )}
            </div>
          </Card>

          <Card className="glass-card p-6">
            <h2 className="text-lg font-semibold text-text-primary mb-1">Recommended Mentor</h2>
            <p className="text-[11px] text-muted font-bold tracking-wider uppercase mb-6">Based on your trajectory</p>
            
            <div className="flex flex-col gap-5">
              {recommended_mentor ? (
                <>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-obsidian-700 shrink-0 border-2 border-gold/20">
                       <img src={recommended_mentor.avatar} alt={recommended_mentor.name} className="w-full h-full object-cover"/>
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary">{recommended_mentor.name}</h4>
                      <p className="text-xs font-bold text-gold uppercase tracking-wider mt-0.5">{recommended_mentor.title}</p>
                      <p className="text-xs text-muted font-medium mt-0.5">{recommended_mentor.company}</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" fullWidth className="font-semibold hover:border-gold hover:text-gold transition-colors">Request Mentorship</Button>
                </>
              ) : (
                <p className="text-muted text-sm font-medium">No mentor match found.</p>
              )}
            </div>
          </Card>
          
          <Card className="glass-card p-6 border-gold/20 shadow-[0_0_30px_rgba(212,163,115,0.05)] relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full blur-[40px] pointer-events-none" />
             <h2 className="text-lg font-semibold text-text-primary mb-3 flex items-center gap-2 relative z-10">
                <SparklesIcon /> <span className="bg-clip-text text-transparent bg-gradient-to-r from-gold to-gold-soft">AI Insight</span>
             </h2>
             <p className="text-sm text-muted mb-5 leading-relaxed font-medium relative z-10">
               {ai_insight}
             </p>
             <Link href="/app/student/assistant" className="text-gold text-sm font-semibold hover:text-gold-soft hover:underline flex items-center gap-1 w-fit transition-colors relative z-10">
               Chat with Career Assistant <ChevronRight className="w-4 h-4 ml-0.5"/>
             </Link>
          </Card>
        </div>

      </div>
    </div>
  );
}

function SparklesIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gold drop-shadow-[0_0_8px_rgba(212,163,115,0.5)]">
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
  );
}
