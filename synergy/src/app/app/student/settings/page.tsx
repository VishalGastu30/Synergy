"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Settings, Shield, Link as LinkIcon, Bell, User, Github, Linkedin, CheckCircle2, MapPin, Mail, Smartphone } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function StudentSettingsPage() {
  const [toggles, setToggles] = useState({
    publicLedger: true,
    recruiterSearch: true,
    emailAlerts: true,
    pushAlerts: false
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
           Student Profile & Settings
         </h1>
         <p className="text-muted font-medium text-sm">Manage your academic identity, privacy visibility, and platform integrations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Profile Card */}
        <Card className="glass-card p-6 border-obsidian-750 shadow-[0_8px_32px_rgba(0,0,0,0.4)] col-span-1 md:col-span-3 lg:col-span-1 flex flex-col items-center text-center h-fit">
           <div className="w-24 h-24 rounded-full bg-obsidian-800 border-4 border-obsidian-750 relative mb-4 shadow-inner flex items-center justify-center overflow-hidden">
               <span className="text-4xl text-muted font-bold">VS</span>
           </div>
           <h2 className="text-xl font-bold text-text-primary mb-1">Vishal Sharma</h2>
           <Badge variant="teal" className="mb-4">STU-8821</Badge>
           <p className="text-sm font-semibold text-muted mb-2">Computer Science, 2025</p>
           
           <div className="w-full h-px bg-obsidian-800 my-4"></div>
           
           <div className="w-full space-y-3 mb-6 text-sm">
             <div className="flex justify-between">
               <span className="text-muted flex items-center gap-2"><MapPin className="w-4 h-4" /> Campus</span>
               <span className="text-text-primary font-medium">Main</span>
             </div>
             <div className="flex justify-between">
               <span className="text-muted flex items-center gap-2"><Mail className="w-4 h-4" /> Email</span>
               <span className="text-text-primary font-medium truncate max-w-[120px]">vishal@uni.edu</span>
             </div>
           </div>
           
           <Button className="w-full bg-gold text-obsidian-900 font-bold hover:bg-gold-soft hover:shadow-[0_0_15px_rgba(212,163,115,0.4)] transition-all">
              Edit Profile
           </Button>
        </Card>

        <div className="col-span-1 md:col-span-2 space-y-6">
          {/* Privacy Settings */}
          <Card className="glass-card p-6 border-obsidian-750">
             <div className="flex items-center gap-3 mb-6 border-b border-obsidian-800 pb-4">
                <Shield className="w-5 h-5 text-teal" />
                <h2 className="text-lg font-bold text-text-primary">Visibility & Privacy</h2>
             </div>
             
             <div className="space-y-6">
               <div className="flex items-center justify-between">
                  <div>
                     <h3 className="font-semibold text-text-primary mb-1">Public Ledger Visibility</h3>
                     <p className="text-xs font-medium text-muted max-w-sm leading-relaxed">Allow your academic proofs and activities to be viewed via a public cryptographic link.</p>
                  </div>
                  <button onClick={() => toggleSetting('publicLedger')} className={`w-12 h-6 rounded-full transition-colors relative ${toggles.publicLedger ? 'bg-gold' : 'bg-obsidian-800 border border-obsidian-700'}`}>
                    <motion.div layout className={`w-5 h-5 bg-white rounded-full shadow absolute top-0.5 ${toggles.publicLedger ? 'left-[26px]' : 'left-[2px]'}`} />
                  </button>
               </div>
               
               <div className="flex items-center justify-between">
                  <div>
                     <h3 className="font-semibold text-text-primary mb-1">Recruiter Searchability</h3>
                     <p className="text-xs font-medium text-muted max-w-sm leading-relaxed">Let connected corporate partners find you in the Talent Engine based on your verified skills.</p>
                  </div>
                  <button onClick={() => toggleSetting('recruiterSearch')} className={`w-12 h-6 rounded-full transition-colors relative ${toggles.recruiterSearch ? 'bg-gold' : 'bg-obsidian-800 border border-obsidian-700'}`}>
                    <motion.div layout className={`w-5 h-5 bg-white rounded-full shadow absolute top-0.5 ${toggles.recruiterSearch ? 'left-[26px]' : 'left-[2px]'}`} />
                  </button>
               </div>
             </div>
          </Card>

          {/* Connected Accounts */}
          <Card className="glass-card p-6 border-obsidian-750">
             <div className="flex items-center gap-3 mb-6 border-b border-obsidian-800 pb-4">
                <LinkIcon className="w-5 h-5 text-gold" />
                <h2 className="text-lg font-bold text-text-primary">Connected Accounts</h2>
             </div>
             
             <div className="space-y-4">
               <div className="flex justify-between items-center p-4 bg-obsidian-900 border border-obsidian-800 rounded-xl">
                 <div className="flex items-center gap-4">
                   <div className="bg-[#24292e] p-2 rounded-lg text-white">
                      <Github className="w-5 h-5" />
                   </div>
                   <div>
                      <h4 className="font-semibold text-text-primary text-sm">GitHub</h4>
                      <p className="text-xs text-muted flex items-center gap-1 mt-0.5"><CheckCircle2 className="w-3 h-3 text-success"/> Connected as vishal-dev</p>
                   </div>
                 </div>
                 <Button size="sm" variant="outline" className="border-error/30 text-error hover:bg-error/10 font-bold px-4">Disconnect</Button>
               </div>
               
               <div className="flex justify-between items-center p-4 bg-obsidian-900 border border-obsidian-800 rounded-xl">
                 <div className="flex items-center gap-4">
                   <div className="bg-[#0077b5] p-2 rounded-lg text-white">
                      <Linkedin className="w-5 h-5" />
                   </div>
                   <div>
                      <h4 className="font-semibold text-text-primary text-sm">LinkedIn</h4>
                      <p className="text-xs text-muted mt-0.5">Not Connected</p>
                   </div>
                 </div>
                 <Button size="sm" variant="outline" className="border-obsidian-700 text-text-primary hover:bg-obsidian-800 hover:border-obsidian-600 font-bold px-4">Connect</Button>
               </div>
             </div>
          </Card>

          {/* Notification Preferences */}
          <Card className="glass-card p-6 border-obsidian-750">
             <div className="flex items-center gap-3 mb-6 border-b border-obsidian-800 pb-4">
                <Bell className="w-5 h-5 text-text-primary" />
                <h2 className="text-lg font-bold text-text-primary">Notification Preferences</h2>
             </div>
             
             <div className="space-y-6">
               <div className="flex items-center justify-between">
                  <div>
                     <h3 className="font-semibold text-text-primary mb-1">Email Digests</h3>
                     <p className="text-xs font-medium text-muted max-w-sm leading-relaxed">Receive weekly summaries of your skill progression and placement activity.</p>
                  </div>
                  <button onClick={() => toggleSetting('emailAlerts')} className={`w-12 h-6 rounded-full transition-colors relative ${toggles.emailAlerts ? 'bg-gold' : 'bg-obsidian-800 border border-obsidian-700'}`}>
                    <motion.div layout className={`w-5 h-5 bg-white rounded-full shadow absolute top-0.5 ${toggles.emailAlerts ? 'left-[26px]' : 'left-[2px]'}`} />
                  </button>
               </div>
               
               <div className="flex items-center justify-between">
                  <div>
                     <h3 className="font-semibold text-text-primary mb-1">Push Alerts (Web)</h3>
                     <p className="text-xs font-medium text-muted max-w-sm leading-relaxed">Immediate browser notifications for incoming interview requests.</p>
                  </div>
                  <button onClick={() => toggleSetting('pushAlerts')} className={`w-12 h-6 rounded-full transition-colors relative ${toggles.pushAlerts ? 'bg-gold' : 'bg-obsidian-800 border border-obsidian-700'}`}>
                    <motion.div layout className={`w-5 h-5 bg-white rounded-full shadow absolute top-0.5 ${toggles.pushAlerts ? 'left-[26px]' : 'left-[2px]'}`} />
                  </button>
               </div>
             </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
