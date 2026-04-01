"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { TrendingDown, FileSearch, ArrowRightCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function GapAnalysisPage() {
  const gaps = [
    { skill: "Docker & K8s", demand: 98, supply: 32, gap: 66, trend: "up" },
    { skill: "System Design", demand: 85, supply: 40, gap: 45, trend: "up" },
    { skill: "Next.js", demand: 70, supply: 65, gap: 5, trend: "stable" },
    { skill: "Python Data Science", demand: 90, supply: 88, gap: 2, trend: "stable" },
    { skill: "Rust", demand: 60, supply: 12, gap: 48, trend: "up" }
  ].sort((a, b) => b.gap - a.gap);

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div>
         <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight flex items-center gap-3">
           <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold shadow-[0_4px_10px_rgba(212,163,115,0.1)]">
              <TrendingDown className="w-5 h-5" />
           </div>
           Curriculum Gap Analysis
         </h1>
         <p className="text-muted font-medium text-sm">Identifying divergances between industry recruiter demands and current student cohorts.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="glass-card p-6 border-obsidian-750">
          <h2 className="text-lg font-bold text-text-primary mb-6 flex items-center gap-2">
            <FileSearch className="w-5 h-5 text-gold" /> Critical Skill Gaps
          </h2>
          
          <div className="space-y-6">
            {gaps.map((item, i) => (
              <motion.div 
                key={item.skill}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex justify-between items-center mb-2">
                   <h3 className="font-bold text-text-primary text-sm">{item.skill}</h3>
                   <Badge variant={item.gap > 40 ? "error" : item.gap > 20 ? "gold" : "success"} className="text-[10px] tracking-widest px-2 py-0.5">
                      {item.gap}% GAP
                   </Badge>
                </div>
                
                <div className="h-2 w-full bg-obsidian-800 rounded-full flex overflow-hidden">
                   <div className="h-full bg-teal" style={{ width: `${item.supply}%` }} />
                   <div className="h-full bg-error/30" style={{ width: `${item.gap}%` }} />
                </div>
                <div className="flex justify-between text-[10px] font-bold text-muted uppercase tracking-wider mt-2">
                   <span>{item.supply}% Verfied Students</span>
                   <span>{item.demand}% Recruiter Demand</span>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="glass-card p-6 border-gold/30 bg-gold/5 shadow-[0_0_15px_rgba(212,163,115,0.05)] text-center h-full flex flex-col justify-center items-center">
             <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center text-gold mb-4 shadow-[0_0_20px_rgba(212,163,115,0.2)]">
               <ArrowRightCircle className="w-8 h-8" />
             </div>
             <h3 className="text-xl font-bold text-text-primary mb-2">Action Required</h3>
             <p className="text-sm font-medium text-muted max-w-sm leading-relaxed mb-6">
               There is a significant deficit in <strong>Containerization (Docker & K8s)</strong> skills compared to active placement requests. Consider adding a mandatory workshop or incentivizing related activity proofs.
             </p>
             <button className="bg-gold text-obsidian-900 font-bold px-6 py-2.5 rounded-lg text-sm hover:shadow-[0_0_15px_rgba(212,163,115,0.4)] transition-all">
               Draft Intervention Playbook
             </button>
          </Card>
        </div>
      </div>
    </div>
  );
}
