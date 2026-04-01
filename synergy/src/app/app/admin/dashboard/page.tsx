"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Users, Server, AlertTriangle, ShieldCheck, CheckCircle2, XCircle, FileText } from "lucide-react";
import { mockSignups } from "@/mock/signups";

export default function AdminDashboard() {
  const pendingManagement = mockSignups.filter(s => s.type === "management" && s.status === "pending");

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
         <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight">Systems Overview</h1>
         <p className="text-muted font-medium">Platform health and global moderation controls.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="glass-card p-6 flex flex-col justify-between group" hoverEffect>
          <div className="flex justify-between items-center mb-4 text-muted">
            <div className="w-10 h-10 rounded-xl bg-obsidian-800 border border-obsidian-750 flex items-center justify-center text-muted group-hover:scale-110 group-hover:text-text-primary transition-all">
               <Users className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted group-hover:text-text-primary transition-colors">Total Users</span>
          </div>
          <div>
             <h3 className="text-3xl font-bold text-text-primary mb-2">{Intl.NumberFormat().format(1204)}</h3>
             <Badge variant="success" className="text-xs">+12 Today</Badge>
          </div>
        </Card>
        
        <Card className="glass-card p-6 flex flex-col justify-between group" hoverEffect>
          <div className="flex justify-between items-center mb-4 text-muted">
            <div className="w-10 h-10 rounded-xl bg-success/10 border border-success/20 flex items-center justify-center text-success shadow-[0_4px_10px_rgba(56,176,0,0.1)] group-hover:scale-110 transition-transform">
               <Server className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted group-hover:text-success transition-colors">System Health</span>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-text-primary mb-2">100%</h3>
            <span className="text-xs text-muted font-bold tracking-wide">All APIs Operational</span>
          </div>
        </Card>

        <Card className="glass-card p-6 flex flex-col justify-between group border-gold/30 hover:border-gold/50 shadow-[0_0_15px_rgba(212,163,115,0.05)]" hoverEffect>
          <div className="flex justify-between items-center mb-4 text-muted">
            <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold shadow-[0_4px_10px_rgba(212,163,115,0.1)] group-hover:scale-110 transition-transform">
               <AlertTriangle className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted group-hover:text-gold transition-colors">To Review</span>
          </div>
          <div>
             <h3 className="text-3xl font-bold text-gold mb-2 group-hover:scale-105 transition-transform origin-left">14</h3>
             <span className="text-xs text-gold/70 font-bold tracking-wide">Flagged Activities</span>
          </div>
        </Card>

        <Card className="glass-card p-6 flex flex-col justify-between group" hoverEffect>
          <div className="flex justify-between items-center mb-4 text-muted">
            <div className="w-10 h-10 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center text-teal shadow-[0_4px_10px_rgba(107,144,128,0.1)] group-hover:scale-110 transition-transform">
               <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted group-hover:text-teal transition-colors">Credentials</span>
          </div>
          <div>
             <h3 className="text-3xl font-bold text-text-primary mb-2">{Intl.NumberFormat().format(8932)}</h3>
             <span className="text-xs text-muted font-bold tracking-wide">Across all ledgers</span>
          </div>
        </Card>
      </div>

      <Card className="glass-card p-6 border-obsidian-750/50">
        <h2 className="text-lg font-semibold text-text-primary mb-6">Recent System Logs</h2>
        <div className="space-y-4 font-mono text-xs overflow-x-auto bg-obsidian-900/50 p-4 rounded-xl border border-obsidian-800 shadow-inner">
          <div className="flex gap-4 p-2.5 rounded hover:bg-obsidian-800 transition-colors cursor-default">
            <span className="text-muted w-20 shrink-0">10:42:15</span>
            <span className="text-teal font-semibold w-24 shrink-0">[AUTH]</span>
            <span className="text-text-primary truncate min-w-0">User STU-892 successfully authenticated. Session ID: xyz...</span>
          </div>
          <div className="flex gap-4 p-2.5 rounded hover:bg-obsidian-800 transition-colors cursor-default">
            <span className="text-muted w-20 shrink-0">10:40:02</span>
            <span className="text-muted font-semibold w-24 shrink-0">[API_V1]</span>
            <span className="text-text-primary truncate min-w-0">Skill graph cached matrix generated in 42ms.</span>
          </div>
          <div className="flex gap-4 p-2.5 rounded bg-error/5 hover:bg-error/10 border-l-2 border-error transition-colors cursor-default">
            <span className="text-muted w-20 shrink-0">10:35:55</span>
            <span className="text-error font-semibold w-24 shrink-0">[SCANNER]</span>
            <span className="text-error truncate min-w-0 font-medium">Activity ACT-500 flagged by heuristic scanner. Reason: PII detected.</span>
          </div>
          <div className="flex gap-4 p-2.5 rounded hover:bg-obsidian-800 transition-colors cursor-default">
            <span className="text-muted w-20 shrink-0">10:15:20</span>
            <span className="text-success font-semibold w-24 shrink-0">[DB_SYNC]</span>
            <span className="text-text-primary truncate min-w-0">Daily snapshot completed. 154MB written to cold storage.</span>
          </div>
        </div>
      </Card>

      <Card className="glass-card p-6 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal/5 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="flex justify-between items-center mb-6 relative z-10">
          <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-teal" />
            Management Access Queue
          </h2>
          <Badge variant="teal" className="text-xs px-3">{pendingManagement.length} Pending</Badge>
        </div>
        
        <div className="space-y-4 relative z-10">
          {pendingManagement.length > 0 ? (
            pendingManagement.map(req => (
              <div key={req.id} className="p-4 rounded-xl bg-obsidian-800 border border-obsidian-750 hover:border-teal/30 flex flex-col md:flex-row gap-4 items-center justify-between transition-all group">
                <div className="flex-1">
                   <h4 className="font-semibold text-text-primary group-hover:text-teal transition-colors">{req.name}</h4>
                   <p className="text-[11px] font-bold text-muted uppercase tracking-wider mb-1 mt-0.5">{(req as any).roleTitle} • {req.department}</p>
                   <p className="text-xs font-semibold text-muted flex items-center gap-1.5 mt-2">
                      <FileText className="w-3.5 h-3.5" /> Required Auth Letter: <a href="#" className="font-bold text-gold hover:text-gold-soft hover:underline transition-colors">{req.proofUrl}</a>
                   </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button size="sm" variant="outline" className="border-success/30 text-success hover:bg-success/10 hover:border-success/50 font-bold px-4 transition-colors">
                    <CheckCircle2 className="w-4 h-4 mr-1.5" /> Grant Access
                  </Button>
                  <Button size="sm" variant="outline" className="border-error/30 text-error hover:bg-error/10 hover:border-error/50 font-bold px-4 transition-colors">
                    <XCircle className="w-4 h-4 mr-1.5" /> Deny
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center p-8 text-center bg-obsidian-900/30 rounded-xl border border-obsidian-800/50 outline-dashed outline-1 outline-obsidian-700/50 outline-offset-4">
               <ShieldCheck className="w-10 h-10 text-muted/30 mb-3" />
               <p className="text-muted font-medium text-sm">No pending management requests.</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
