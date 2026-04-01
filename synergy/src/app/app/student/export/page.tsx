"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Download, Share2, Linkedin, FileText, CheckCircle2 } from "lucide-react";

export default function StudentExportLedger() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight">Export Cryptographic Ledger</h1>
        <p className="text-muted font-medium">Generate verifiable proof summaries to attach to your applications.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
           <Card className="glass-card p-6 border-obsidian-750/50">
              <h2 className="text-xl font-semibold text-text-primary mb-6 flex items-center gap-2">
                 <FileText className="w-5 h-5 text-gold" />
                 Skill Summary Report
              </h2>

              <div className="space-y-4 mb-8">
                 <div className="flex items-center gap-3 p-3 rounded-lg bg-obsidian-900 border border-obsidian-750">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    <div>
                       <p className="text-sm font-semibold text-text-primary">12 Faculty Validations</p>
                       <p className="text-[10px] text-muted uppercase tracking-wider font-bold">Cryptographically Secured</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-3 p-3 rounded-lg bg-obsidian-900 border border-obsidian-750">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    <div>
                       <p className="text-sm font-semibold text-text-primary">Top 8% in System Design</p>
                       <p className="text-[10px] text-muted uppercase tracking-wider font-bold">Verified by Synergy AI</p>
                    </div>
                 </div>
              </div>

              <div className="flex gap-4">
                 <Button className="flex-1 hover:scale-105 transition-transform bg-gold text-obsidian-900 border-gold hover:bg-gold-soft hover:shadow-[0_0_15px_rgba(212,163,115,0.4)]" variant="primary">
                    <Download className="w-4 h-4 mr-2" /> PDF Export
                 </Button>
                 <Button className="flex-1 hover:border-gold hover:text-gold transition-colors" variant="outline">
                    <Share2 className="w-4 h-4 mr-2" /> Share Link
                 </Button>
              </div>
           </Card>

           <Card className="glass-card p-6 bg-gradient-to-br from-obsidian-800 to-obsidian-900 border-obsidian-750/80">
              <h2 className="text-lg font-semibold text-text-primary mb-3">Why use the ledger export?</h2>
              <p className="text-sm text-muted leading-relaxed font-medium mb-4">
                 Traditional resumes are trust-based. A Synergy exported ledger proves your claims with attached cryptographically-signed faculty verifications. Recruiters trust proof over claims.
              </p>
           </Card>
        </div>

        <div className="space-y-6">
           <Card className="glass-card p-6 border-obsidian-750/50">
              <h2 className="text-xl font-semibold text-text-primary mb-6 flex items-center gap-2">
                 <Linkedin className="w-5 h-5 text-blue-400" />
                 One-Click LinkedIn Sync
              </h2>
              
              <p className="text-sm text-muted mb-6 font-medium leading-relaxed">
                 Sync your verified skills and activities directly to your LinkedIn profile. Your connections will see green checkmarks next to verified claims.
              </p>

              <div className="space-y-4 mb-8">
                 <div className="p-4 rounded-xl border border-obsidian-700 bg-obsidian-800">
                    <div className="flex justify-between items-start mb-2">
                       <h4 className="font-semibold text-text-primary text-sm">React Native E-Commerce App</h4>
                       <span className="text-[10px] bg-teal/10 text-teal px-2 py-1 rounded-full uppercase tracking-widest font-bold">Ready</span>
                    </div>
                    <p className="text-xs text-muted">A fully functional e-commerce app handling payments via Stripe.</p>
                 </div>
              </div>

              <Button fullWidth className="bg-[#0A66C2] hover:bg-[#004182] text-white border-0 hover:scale-105 transition-all focus:ring-[#0A66C2]">
                 Sync to LinkedIn Profile
              </Button>
           </Card>
        </div>
      </div>
    </div>
  );
}
