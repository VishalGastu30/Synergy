"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Users, Mail, CheckCircle2, MoreHorizontal, Clock, CalendarDays, ExternalLink, Activity } from "lucide-react";

export default function PipelinePage() {
  const [activeTab, setActiveTab] = useState("shortlisted");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold shadow-[0_4px_10px_rgba(212,163,115,0.1)]">
             <Users className="w-5 h-5" />
          </div>
          Talent Pipeline
        </h1>
        <p className="text-muted font-medium text-sm">Manage shortlisted candidates, cryptographic interview requests, and verified offers.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-obsidian-750/50 pb-px">
        {[
          { id: "shortlisted", label: "Shortlisted", count: 12 },
          { id: "requested", label: "Requests Sent", count: 3 },
          { id: "interviewing", label: "Active Interviews", count: 5 }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 font-semibold transition-colors ${
              activeTab === tab.id 
                ? "border-gold text-gold" 
                : "border-transparent text-muted hover:text-text-primary hover:border-obsidian-600"
            }`}
          >
            {tab.label}
            <Badge variant="default" className={`bg-obsidian-800 ${activeTab === tab.id ? 'text-gold border-gold/30' : 'text-muted border-obsidian-700'}`}>{tab.count}</Badge>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: "Rahul Sharma", role: "Systems Engineer", status: "Evaluation Pending", id: 1, match: 94 },
          { name: "Vikram Singh", role: "Data Scientist", status: "Reviewing Code", id: 2, match: 88 }
        ].map((candidate, i) => (
          <motion.div
             key={candidate.id}
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: i * 0.1 }}
          >
            <Card className="glass-card p-6 border-obsidian-750 hover:border-gold/30 transition-all group relative overflow-hidden">
               {/* Edge glow */}
               <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
               
               <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-xl bg-obsidian-800 border border-obsidian-750 shrink-0 overflow-hidden flex items-center justify-center font-bold text-muted shadow-inner">
                        {candidate.name[0]}
                     </div>
                     <div>
                        <h3 className="font-bold text-text-primary group-hover:text-gold transition-colors">{candidate.name}</h3>
                        <p className="text-xs uppercase tracking-wider font-semibold text-muted mt-0.5">{candidate.role}</p>
                     </div>
                  </div>
                  <button className="text-muted hover:text-text-primary transition-colors">
                     <MoreHorizontal className="w-5 h-5" />
                  </button>
               </div>
               
               <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center text-xs font-semibold">
                     <span className="text-muted uppercase tracking-wider">Suitability</span>
                     <span className="text-teal bg-teal/10 px-2 py-0.5 rounded border border-teal/20">{candidate.match}% Match</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-semibold">
                     <span className="text-muted uppercase tracking-wider">Status</span>
                     <span className="text-gold flex items-center gap-1"><Clock className="w-3 h-3" /> {candidate.status}</span>
                  </div>
               </div>
               
               <div className="grid grid-cols-2 gap-3 pt-6 border-t border-obsidian-750/50">
                  <Button variant="outline" className="border-obsidian-750 text-muted hover:text-text-primary shadow-inner text-xs font-bold uppercase tracking-wider">
                     <Activity className="w-4 h-4 mr-1.5" /> Analytics
                  </Button>
                  <Button className="bg-gold text-obsidian-900 font-bold hover:bg-gold-soft hover:shadow-[0_0_15px_rgba(212,163,115,0.4)] transition-all text-xs uppercase tracking-wider">
                     <Mail className="w-4 h-4 mr-1.5" /> Request
                  </Button>
               </div>
            </Card>
          </motion.div>
        ))}
      </div>
      
    </div>
  );
}
