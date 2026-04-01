"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { RadialProgress } from "@/components/ui/RadialProgress";
import { Compass, Sparkles, Map, Target, TrendingUp, CheckCircle2 } from "lucide-react";

export default function StudentPathfinder() {
  const currentTarget = "Senior Frontend Engineer";
  const requiredSkills = [
    { name: "React / Next.js Patterns", level: 85, verified: true },
    { name: "State Management (Zustand/Redux)", level: 60, verified: false },
    { name: "Web Performance & Vitals", level: 40, verified: false },
    { name: "System Design basics", level: 20, verified: false },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight">AI Pathfinder</h1>
          <p className="text-muted font-medium">Your personalized career roadmap mapped against live recruiter demands.</p>
        </div>
        <Button className="hover:scale-105 transition-transform shadow-[0_0_20px_rgba(212,163,115,0.4)]">
          <Sparkles className="w-4 h-4 mr-2" />
          Recalibrate Path
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Col - Current Target */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="glass-card p-6 border-gold/40 bg-gradient-to-br from-gold/10 to-transparent relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold/20 rounded-full blur-[40px] pointer-events-none" />
            <h2 className="text-[11px] font-bold text-gold uppercase tracking-widest mb-4">Current Target Role</h2>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center text-gold shadow-[0_0_15px_rgba(212,163,115,0.3)]">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text-primary leading-tight">{currentTarget}</h3>
                <span className="text-xs text-muted font-medium">Top 8% Demand</span>
              </div>
            </div>

            <div className="flex items-center justify-center py-4 border-t border-gold/20">
               <RadialProgress value={56} label="56%" sublabel="Readiness" size={140} color="gold" />
            </div>
            
            <p className="text-sm text-text-primary mt-4 font-medium leading-relaxed text-center">
               You are missing verifiable projects in Web Performance to break into the 70% confidence bracket.
            </p>
          </Card>

          <Card className="glass-card p-6 border-obsidian-750/80">
            <h3 className="font-semibold text-text-primary mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-teal" /> Market Velocity
            </h3>
            <div className="space-y-4">
               <div>
                  <div className="flex justify-between text-xs mb-1">
                     <span className="text-muted font-medium">Hiring Demand</span>
                     <span className="text-success font-bold">+12% YoY</span>
                  </div>
                  <div className="w-full bg-obsidian-900 rounded-full h-1.5 border border-obsidian-750">
                     <div className="bg-success h-full rounded-full w-[85%] shadow-[0_0_10px_rgba(56,176,0,0.5)]" />
                  </div>
               </div>
               <div>
                  <div className="flex justify-between text-xs mb-1">
                     <span className="text-muted font-medium">Supply of Candidates</span>
                     <span className="text-error font-bold">High</span>
                  </div>
                  <div className="w-full bg-obsidian-900 rounded-full h-1.5 border border-obsidian-750">
                     <div className="bg-error h-full rounded-full w-[90%] shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                  </div>
               </div>
               <p className="text-xs text-muted italic pt-2 border-t border-obsidian-750/50">
                  Differentiation via 'System Design' gives you an edge over 82% of peers.
               </p>
            </div>
          </Card>
        </div>

        {/* Right Col - Node Map / Requirements */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-card p-6 min-h-[500px]">
             <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-semibold text-text-primary flex items-center gap-2">
                  <Map className="w-5 h-5 text-gold" /> Skill Node Map
                </h3>
                <Badge variant="teal">Auto-Syncing</Badge>
             </div>

             <div className="relative border-l-2 border-obsidian-700 ml-4 space-y-10 pb-8">
               {requiredSkills.map((skill, index) => (
                 <div key={index} className="relative pl-8">
                    {/* Node Dot */}
                    <div className={`absolute -left-[11px] top-1 w-5 h-5 rounded-full border-4 border-obsidian-900 flex items-center justify-center ${skill.verified ? 'bg-gold shadow-[0_0_15px_rgba(212,163,115,0.6)]' : 'bg-obsidian-700'}`}>
                       {skill.verified && <CheckCircle2 className="w-3 h-3 text-obsidian-900 absolute" />}
                    </div>
                    
                    <div className="bg-obsidian-800/80 p-5 rounded-xl border border-obsidian-750/80 transition-all hover:border-gold/30 hover:bg-obsidian-800">
                       <div className="flex justify-between items-start mb-2">
                          <h4 className={`text-lg font-semibold ${skill.verified ? 'text-text-primary' : 'text-slate-300'}`}>{skill.name}</h4>
                          <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md ${skill.verified ? 'bg-gold/10 text-gold border border-gold/20' : 'bg-obsidian-750 text-muted'}`}>
                             {skill.verified ? 'Verified Master' : `${skill.level}% Readiness`}
                          </span>
                       </div>
                       
                       {!skill.verified && (
                          <>
                             <div className="w-full bg-obsidian-900 rounded-full h-1.5 my-4 border border-obsidian-750 overflow-hidden">
                                <div className="bg-gradient-to-r from-teal to-gold h-full rounded-full" style={{ width: `${skill.level}%` }} />
                             </div>
                             
                             <div className="mt-4 pt-4 border-t border-obsidian-750/50 flex gap-3">
                                <Button size="sm" variant="outline" className="text-xs px-3 hover:border-gold hover:text-gold transition-colors">Start AI Quest</Button>
                                <Button size="sm" variant="ghost" className="text-xs px-3 text-muted hover:text-text-primary transition-colors">Find Mentors</Button>
                             </div>
                          </>
                       )}
                       {skill.verified && (
                         <div className="mt-2 text-sm text-gold/80 flex items-center gap-1.5 font-medium">
                           <Sparkles className="w-3.5 h-3.5" /> Ledger Entry Synced
                         </div>
                       )}
                    </div>
                 </div>
               ))}
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
