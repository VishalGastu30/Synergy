"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Settings, CheckSquare, Bell, UserCircle2, Mail, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function FacultySettingsPage() {
  const [toggles, setToggles] = useState({
    autoReview: false,
    bulkApprove: true,
    digestEmails: true,
    publicProfile: true
  });

  const toggleSetting = (key: keyof typeof toggles) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      <div>
         <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight flex items-center gap-3">
           <div className="w-10 h-10 rounded-xl bg-obsidian-800 border border-obsidian-750 flex items-center justify-center text-muted shadow-inner">
              <Settings className="w-5 h-5" />
           </div>
           Faculty Preferences
         </h1>
         <p className="text-muted font-medium text-sm">Manage verification workflows, notification digests, and your public academic profile.</p>
      </div>

      <div className="space-y-6">
        {/* Verification Architecture */}
        <Card className="glass-card p-6 border-obsidian-750">
           <div className="flex items-center gap-3 mb-6 border-b border-obsidian-800 pb-4">
              <ShieldCheck className="w-5 h-5 text-teal" />
              <h2 className="text-lg font-bold text-text-primary">Verification Workflows</h2>
           </div>
           
           <div className="space-y-6">
             <div className="flex items-center justify-between">
                <div>
                   <h3 className="font-semibold text-text-primary mb-1">Enable Bulk Verification</h3>
                   <p className="text-xs font-medium text-muted max-w-sm leading-relaxed">Allow swiping/multi-select approvals for low-risk level 1 skills.</p>
                </div>
                <button onClick={() => toggleSetting('bulkApprove')} className={`w-12 h-6 rounded-full transition-colors relative ${toggles.bulkApprove ? 'bg-gold' : 'bg-obsidian-800 border border-obsidian-700'}`}>
                  <motion.div layout className={`w-5 h-5 bg-white rounded-full shadow absolute top-0.5 ${toggles.bulkApprove ? 'left-[26px]' : 'left-[2px]'}`} />
                </button>
             </div>
             
             <div className="flex items-center justify-between pt-4 border-t border-obsidian-800/50">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 flex items-center justify-center bg-obsidian-900 border border-obsidian-700 rounded-lg text-muted">
                     <CheckSquare className="w-5 h-5" />
                   </div>
                   <div>
                     <h3 className="font-semibold text-text-primary mb-0.5">Auto-Assign Review</h3>
                     <p className="text-xs text-muted max-w-sm">Automatically assign me to generic departmental submissions.</p>
                   </div>
                </div>
                <button onClick={() => toggleSetting('autoReview')} className={`w-12 h-6 rounded-full transition-colors relative ${toggles.autoReview ? 'bg-gold' : 'bg-obsidian-800 border border-obsidian-700'}`}>
                  <motion.div layout className={`w-5 h-5 bg-white rounded-full shadow absolute top-0.5 ${toggles.autoReview ? 'left-[26px]' : 'left-[2px]'}`} />
                </button>
             </div>
           </div>
        </Card>

        {/* Notifications */}
        <Card className="glass-card p-6 border-obsidian-750">
           <div className="flex items-center gap-3 mb-6 border-b border-obsidian-800 pb-4">
              <Bell className="w-5 h-5 text-gold" />
              <h2 className="text-lg font-bold text-text-primary">Digests & Alerts</h2>
           </div>
           
           <div className="space-y-6">
             <div className="flex items-center justify-between">
                <div>
                   <h3 className="font-semibold text-text-primary mb-1">Queue Size Alerts</h3>
                   <p className="text-xs font-medium text-muted max-w-sm leading-relaxed">Send an urgent ping if my pending verification queue exceeds 50 items.</p>
                </div>
                <Button size="sm" variant="outline" className="border-obsidian-750 text-text-primary font-bold px-4">Threshold: 50</Button>
             </div>
             
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <Mail className="w-6 h-6 text-muted" />
                   <h3 className="font-semibold text-text-primary mb-1">Weekly Verification Digest</h3>
                </div>
                <button onClick={() => toggleSetting('digestEmails')} className={`w-12 h-6 rounded-full transition-colors relative ${toggles.digestEmails ? 'bg-gold' : 'bg-obsidian-800 border border-obsidian-700'}`}>
                  <motion.div layout className={`w-5 h-5 bg-white rounded-full shadow absolute top-0.5 ${toggles.digestEmails ? 'left-[26px]' : 'left-[2px]'}`} />
                </button>
             </div>
           </div>
        </Card>

      </div>
    </div>
  );
}
