"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Settings, Shield, Link as LinkIcon, Bell, Database, Activity, ToggleLeft, ToggleRight } from "lucide-react";
import { useState } from "react";

export default function AdminSettingsPage() {
  const [toggles, setToggles] = useState({
    autoVerify: true,
    mlMatching: true,
    publicLedger: false,
    emailAlerts: true,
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
           Platform Configuration
         </h1>
         <p className="text-muted font-medium text-sm">Manage global variables, integrations, and compliance guardrails.</p>
      </div>

      <div className="space-y-6">
        {/* Core Settings */}
        <Card className="glass-card p-6 border-obsidian-750 shadow-inner">
           <div className="flex items-center gap-3 mb-6 border-b border-obsidian-800 pb-4">
              <Shield className="w-5 h-5 text-teal" />
              <h2 className="text-lg font-bold text-text-primary">Security & Compliance</h2>
           </div>
           
           <div className="space-y-6">
             <div className="flex items-center justify-between">
                <div>
                   <h3 className="font-semibold text-text-primary mb-1">Strict Activity Verification</h3>
                   <p className="text-xs font-medium text-muted max-w-sm leading-relaxed">Require 2 faculty approvals for core engineering activities before appending to ledger.</p>
                </div>
                <button onClick={() => toggleSetting('autoVerify')} className="text-gold focus:outline-none hover:scale-105 transition-transform">
                  {toggles.autoVerify ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-muted" />}
                </button>
             </div>
             
             <div className="flex items-center justify-between">
                <div>
                   <h3 className="font-semibold text-text-primary mb-1">Public Ledger Explorer</h3>
                   <p className="text-xs font-medium text-muted max-w-sm leading-relaxed">Allow unauthenticated external verification of student proof URLs.</p>
                </div>
                <button onClick={() => toggleSetting('publicLedger')} className="text-gold focus:outline-none hover:scale-105 transition-transform">
                  {toggles.publicLedger ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-muted" />}
                </button>
             </div>
           </div>
        </Card>

        {/* Intelligence Settings */}
        <Card className="glass-card p-6 border-obsidian-750 shadow-inner">
           <div className="flex items-center gap-3 mb-6 border-b border-obsidian-800 pb-4">
              <Activity className="w-5 h-5 text-gold" />
              <h2 className="text-lg font-bold text-text-primary">Synergy Intelligence Engine</h2>
           </div>
           
           <div className="space-y-6">
             <div className="flex items-center justify-between">
                <div>
                   <h3 className="font-semibold text-text-primary mb-1">ML-Powered Recruiter Matching</h3>
                   <p className="text-xs font-medium text-muted max-w-sm leading-relaxed">Use neural embeddings to match student skill clusters to recruiter requests.</p>
                </div>
                <button onClick={() => toggleSetting('mlMatching')} className="text-gold focus:outline-none hover:scale-105 transition-transform">
                  {toggles.mlMatching ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-muted" />}
                </button>
             </div>
             <div className="pt-4 mt-4 border-t border-obsidian-800/50">
               <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-4">API Rate Limits (Per 15m)</h3>
               <div className="grid grid-cols-2 gap-4">
                 <div className="bg-obsidian-900 border border-obsidian-800 p-3 rounded-xl flex justify-between items-center shadow-inner">
                   <span className="text-sm font-semibold text-text-primary">Pathfinder API</span>
                   <Badge variant="default" className="text-text-primary border-obsidian-750">200 reqs</Badge>
                 </div>
                 <div className="bg-obsidian-900 border border-obsidian-800 p-3 rounded-xl flex justify-between items-center shadow-inner">
                   <span className="text-sm font-semibold text-text-primary">Talent Graph</span>
                   <Badge variant="default" className="text-text-primary border-obsidian-750">50 reqs</Badge>
                 </div>
               </div>
             </div>
           </div>
        </Card>

        {/* Integrations */}
        <Card className="glass-card p-6 border-obsidian-750 shadow-inner">
           <div className="flex items-center gap-3 mb-6 border-b border-obsidian-800 pb-4">
              <LinkIcon className="w-5 h-5 text-success" />
              <h2 className="text-lg font-bold text-text-primary">External Integrations</h2>
           </div>
           
           <div className="space-y-4">
             {[
               { name: "LinkedIn Data Sync", status: "Connected", isConnected: true },
               { name: "GitHub GraphQL API", status: "Connected", isConnected: true },
               { name: "University LMS (Canvas)", status: "Disconnected", isConnected: false },
             ].map(integration => (
               <div key={integration.name} className="flex justify-between items-center p-4 bg-obsidian-900 border border-obsidian-800 rounded-xl hover:border-obsidian-700 transition-colors shadow-inner group">
                 <div className="flex items-center gap-3">
                   <Database className={`w-4 h-4 ${integration.isConnected ? 'text-text-primary' : 'text-muted'}`} />
                   <span className={`font-semibold ${integration.isConnected ? 'text-text-primary' : 'text-muted group-hover:text-text-primary transition-colors'}`}>{integration.name}</span>
                 </div>
                 {integration.isConnected ? (
                   <Button size="sm" variant="outline" className="border-error/30 text-error hover:bg-error/10 hover:border-error/50 font-bold px-4 transition-colors">Revoke</Button>
                 ) : (
                   <Button size="sm" variant="outline" className="border-obsidian-700 text-text-primary hover:bg-obsidian-800 hover:border-obsidian-600 font-bold px-4 transition-colors">Connect</Button>
                 )}
               </div>
             ))}
           </div>
        </Card>
        
        <div className="flex justify-end pt-4">
          <Button className="bg-success text-obsidian-900 font-bold hover:bg-success-soft px-8 hover:shadow-[0_0_15px_rgba(56,176,0,0.4)] transition-all">Save Changes</Button>
        </div>
      </div>
    </div>
  );
}
