"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Radar, AlertTriangle, TrendingDown, Users, Search, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function RadarPage() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div>
         <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight flex items-center gap-3">
           <div className="w-10 h-10 rounded-xl bg-error/10 border border-error/20 flex items-center justify-center text-error shadow-[0_4px_10px_rgba(255,0,0,0.1)]">
              <Radar className="w-5 h-5" />
           </div>
           Early Warning Radar
         </h1>
         <p className="text-muted font-medium text-sm">Real-time identification of at-risk students and deteriorating placement signals.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card p-6 border-error/30 shadow-[0_0_15px_rgba(255,0,0,0.05)]">
           <div className="flex items-center gap-3 mb-2">
             <AlertTriangle className="w-5 h-5 text-error" />
             <h3 className="font-bold text-text-primary">Critical Watch</h3>
           </div>
           <p className="text-3xl font-bold text-error mb-1">24</p>
           <p className="text-xs font-semibold text-muted">Students lacking core skills</p>
        </Card>
        
        <Card className="glass-card p-6 border-gold/30">
           <div className="flex items-center gap-3 mb-2">
             <TrendingDown className="w-5 h-5 text-gold" />
             <h3 className="font-bold text-text-primary">Decaying Verify Rate</h3>
           </div>
           <p className="text-3xl font-bold text-gold mb-1">-18%</p>
           <p className="text-xs font-semibold text-muted">MoM Faculty Verification</p>
        </Card>

        <Card className="glass-card p-6 border-obsidian-750">
           <div className="flex items-center gap-3 mb-2">
             <Users className="w-5 h-5 text-teal" />
             <h3 className="font-bold text-text-primary">Ghosting Rate</h3>
           </div>
           <p className="text-3xl font-bold text-text-primary mb-1">12%</p>
           <p className="text-xs font-semibold text-muted">Active recruitment drop-offs</p>
        </Card>
      </div>

      <Card className="glass-card p-6 border-obsidian-750 max-w-3xl">
        <h2 className="text-lg font-bold text-text-primary mb-6">At-Risk Student Roster</h2>
        
        <div className="space-y-4">
          {[
            { id: "STU-8821", name: "Priya Sharma", issue: "Missing 'Systems Design' verification, required by 4 shortlisters.", severity: "high" },
            { id: "STU-1092", name: "Rahul Verma", issue: "Activity submission velocity dropped by 80% this month.", severity: "medium" },
            { id: "STU-4410", name: "Aisha Khan", issue: "Failed technical assessment for 3 connected pipelines.", severity: "high" }
          ].map((student, i) => (
             <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               key={student.id} 
               className="p-4 rounded-xl bg-obsidian-900 border border-obsidian-800 flex justify-between items-center group hover:border-obsidian-700 transition-colors"
             >
                <div className="flex items-start gap-4">
                  <div className={`mt-1 w-2 h-2 rounded-full ${student.severity === 'high' ? 'bg-error shadow-[0_0_8px_rgba(255,0,0,0.8)]' : 'bg-gold shadow-[0_0_8px_rgba(212,163,115,0.8)]'}`} />
                  <div>
                    <h4 className="font-bold text-text-primary text-sm flex items-center gap-2">
                      {student.name} <span className="text-xs font-bold text-muted bg-obsidian-800 px-2 py-0.5 rounded">{student.id}</span>
                    </h4>
                    <p className="text-xs font-medium text-muted mt-1">{student.issue}</p>
                  </div>
                </div>
                <button className="text-xs font-bold text-teal bg-teal/10 px-3 py-1.5 rounded-lg border border-teal/20 hover:bg-teal/20 transition-colors">
                  Intervene
                </button>
             </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
}
