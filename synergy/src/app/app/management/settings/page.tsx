"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Settings, DownloadCloud, Activity, Bell, FileSearch, Fingerprint } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ManagementSettingsPage() {
  const [toggles, setToggles] = useState({
    autoExport: true,
    radarAlerts: true,
    weeklyReport: false,
    anomalyDetection: true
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
           Management Preferences
         </h1>
         <p className="text-muted font-medium text-sm">Configure your dashboard reporting triggers and analytics export settings.</p>
      </div>

      <div className="space-y-6">
        {/* Data Architecture */}
        <Card className="glass-card p-6 border-obsidian-750">
           <div className="flex items-center gap-3 mb-6 border-b border-obsidian-800 pb-4">
              <DownloadCloud className="w-5 h-5 text-teal" />
              <h2 className="text-lg font-bold text-text-primary">Data & Export</h2>
           </div>
           
           <div className="space-y-6">
             <div className="flex items-center justify-between">
                <div>
                   <h3 className="font-semibold text-text-primary mb-1">Automated CSV Export</h3>
                   <p className="text-xs font-medium text-muted max-w-sm leading-relaxed">Schedule monthly global analytics dumps. Requires admin-level cryptographic signature to approve.</p>
                </div>
                <button onClick={() => toggleSetting('autoExport')} className={`w-12 h-6 rounded-full transition-colors relative ${toggles.autoExport ? 'bg-gold' : 'bg-obsidian-800 border border-obsidian-700'}`}>
                  <motion.div layout className={`w-5 h-5 bg-white rounded-full shadow absolute top-0.5 ${toggles.autoExport ? 'left-[26px]' : 'left-[2px]'}`} />
                </button>
             </div>
             
             <div className="flex items-center justify-between pt-4 border-t border-obsidian-800/50">
                <div className="flex items-center gap-3">
                   <Fingerprint className="w-8 h-8 text-muted p-1 border border-obsidian-700 bg-obsidian-900 rounded-lg" />
                   <div>
                     <h3 className="font-semibold text-text-primary mb-0.5">Authorization Level</h3>
                     <p className="text-xs text-muted">Tier 2 Manager Access</p>
                   </div>
                </div>
                <Button size="sm" variant="outline" className="border-obsidian-750 text-text-primary font-bold">Request Elevation</Button>
             </div>
           </div>
        </Card>

        {/* Radar Alerts */}
        <Card className="glass-card p-6 border-obsidian-750">
           <div className="flex items-center gap-3 mb-6 border-b border-obsidian-800 pb-4">
              <Activity className="w-5 h-5 text-gold" />
              <h2 className="text-lg font-bold text-text-primary">Intelligence Radar</h2>
           </div>
           
           <div className="space-y-6">
             <div className="flex items-center justify-between">
                <div>
                   <h3 className="font-semibold text-text-primary mb-1">Anomaly Detection</h3>
                   <p className="text-xs font-medium text-muted max-w-sm leading-relaxed">Flag departments exhibiting drastic drops in verification throughput (-20% WoW).</p>
                </div>
                <button onClick={() => toggleSetting('anomalyDetection')} className={`w-12 h-6 rounded-full transition-colors relative ${toggles.anomalyDetection ? 'bg-gold' : 'bg-obsidian-800 border border-obsidian-700'}`}>
                  <motion.div layout className={`w-5 h-5 bg-white rounded-full shadow absolute top-0.5 ${toggles.anomalyDetection ? 'left-[26px]' : 'left-[2px]'}`} />
                </button>
             </div>
             
             <div className="flex items-center justify-between">
                <div>
                   <h3 className="font-semibold text-text-primary mb-1">Push Radar Alerts</h3>
                   <p className="text-xs font-medium text-muted max-w-sm leading-relaxed">Receive urgent notifications when a top-tier student shows churn risk.</p>
                </div>
                <button onClick={() => toggleSetting('radarAlerts')} className={`w-12 h-6 rounded-full transition-colors relative ${toggles.radarAlerts ? 'bg-gold' : 'bg-obsidian-800 border border-obsidian-700'}`}>
                  <motion.div layout className={`w-5 h-5 bg-white rounded-full shadow absolute top-0.5 ${toggles.radarAlerts ? 'left-[26px]' : 'left-[2px]'}`} />
                </button>
             </div>
           </div>
        </Card>

      </div>
    </div>
  );
}
