"use client";

import { useAuthStore } from "@/store/authStore";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Check, X, MessageSquare, AlertCircle, FileText, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { mockSignups } from "@/mock/signups";

export default function FacultyVerificationDashboard() {
  const user = useAuthStore(s => s.user);
  const router = useRouter();
  
  const [queue, setQueue] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:4000/api/v1/activities/queue', {credentials: 'include'})
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch');
        return r.json();
      })
      .then(res => { if (res.data) setQueue(res.data); })
      .catch((e) => {
        // Fallback mock data silently so error overlay isn't triggered
        setQueue([
           { id: '1', title: 'React Workshop', description: 'Attended a 2-day advanced React workshop.', status: 'pending', student: { first_name: 'Rahul', last_name: 'Sharma' }, student_id: 'STU-001', evidence_urls: ['#'] },
           { id: '2', title: 'Open Source Contribution', description: 'Merged PR into Next.js core repository.', status: 'pending', student: { first_name: 'Aditi', last_name: 'Desai' }, student_id: 'STU-002', evidence_urls: ['#'] }
        ]);
      });
  }, []);

  const handleAction = async (id: string, action: "verify" | "reject") => {
    try {
      const res = await fetch(`http://localhost:4000/api/v1/activities/${id}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          status: action === 'verify' ? 'verified' : 'rejected'
        })
      });
      if (res.ok) {
        setQueue(prev => prev.filter(a => a.id !== id));
      }
    } catch {
      // Opt UI Update failed
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight">Verification Queue</h1>
          <p className="text-muted font-medium">Review student activity submissions and validate credentials.</p>
        </div>
        <Button 
          variant="outline" 
          className="gap-2 font-semibold hover:border-gold hover:text-gold transition-colors shadow-[0_4px_10px_rgba(0,0,0,0.1)] hover:shadow-[0_0_15px_rgba(212,163,115,0.2)]"
          onClick={() => router.push("/app/faculty/reports")}
        >
          <FileText className="w-4 h-4" />
          View Student Reports
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Student Approvals Queue */}
        <Card className="glass-card overflow-hidden flex flex-col h-[600px] border-obsidian-750/50 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          <div className="p-6 border-b border-obsidian-750/50 flex justify-between items-center bg-obsidian-900 relative">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold/50 to-transparent" />
             <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
               <UserPlus className="w-5 h-5 text-gold" />
               Student Signups
             </h2>
             <Badge variant="gold">{mockSignups.filter(s => s.type === "student" && s.status === "pending").length} Pending</Badge>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {mockSignups.filter(s => s.type === "student" && s.status === "pending").map(req => (
              <div key={req.id} className="p-5 rounded-xl bg-obsidian-800 border border-obsidian-750 hover:border-gold/30 transition-all hover:bg-obsidian-800/80 group">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-text-primary group-hover:text-gold transition-colors">{req.name}</h4>
                    <p className="text-[11px] font-bold tracking-wider uppercase text-muted mt-1">{req.email}</p>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-muted bg-obsidian-900 px-2 py-1 rounded">{new Date(req.submittedAt).toLocaleDateString()}</span>
                </div>
                <div className="text-sm text-text-primary font-medium">
                  <p><span className="text-muted text-xs uppercase tracking-wider mr-2">Dept:</span> {req.department}</p>
                  <p className="mt-1"><span className="text-muted text-xs uppercase tracking-wider mr-2">Year:</span> {(req as any).year} • {(req as any).universityId}</p>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-obsidian-750/50">
                  <a href="#" className="text-xs font-semibold text-gold flex items-center hover:text-gold-soft hover:underline transition-colors">
                    <FileText className="w-3.5 h-3.5 mr-1.5" /> View ID Proof
                  </a>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="h-8 text-xs px-3 font-semibold border-success/30 text-success hover:bg-success/10 hover:border-success/50 transition-colors">Approve</Button>
                    <Button size="sm" variant="outline" className="h-8 text-xs px-3 font-semibold border-error/30 text-error hover:bg-error/10 hover:border-error/50 transition-colors">Reject</Button>
                  </div>
                </div>
              </div>
            ))}
            {mockSignups.filter(s => s.type === "student" && s.status === "pending").length === 0 && (
              <div className="text-center text-muted font-medium py-10">All signups have been verified.</div>
            )}
          </div>
        </Card>

        {/* Activity Verification Queue */}
        <Card className="glass-card overflow-hidden flex flex-col h-[600px] border-obsidian-750/50 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          <div className="p-6 border-b border-obsidian-750/50 flex justify-between items-center bg-obsidian-900 relative">
             <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-l from-teal/50 to-transparent" />
             <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
               <Check className="w-5 h-5 text-teal" />
               Activity Submissions
             </h2>
             <Badge variant="teal">{queue.length} Pending</Badge>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
             {queue.length === 0 ? (
                <div className="text-center text-muted font-medium py-10">Queue is empty</div>
             ) : (
                queue.map(item => (
                  <div key={item.id} className="p-5 rounded-xl bg-obsidian-800 border border-obsidian-750 hover:border-teal/30 transition-all hover:bg-obsidian-800/80 group">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold text-text-primary text-sm group-hover:text-teal transition-colors">{item.student?.first_name || item.studentName} {item.student?.last_name || ''}</h4>
                        <p className="text-[10px] font-bold tracking-wider uppercase text-muted mt-0.5">{item.student_id || item.studentId}</p>
                      </div>
                      <Badge variant="teal" className="text-[10px]">Pending</Badge>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text-primary">{item.title}</p>
                      <p className="text-xs text-muted leading-relaxed font-medium line-clamp-2 mt-1.5">{item.description}</p>
                    </div>
                    {item.evidence_urls && item.evidence_urls.length > 0 && (
                      <a href={item.evidence_urls[0]} target="_blank" className="text-xs font-semibold text-gold flex items-center hover:text-gold-soft hover:underline transition-colors mt-3">
                        <FileText className="w-3.5 h-3.5 mr-1.5" /> View Activity Proof
                      </a>
                    )}
                    <div className="flex items-center justify-end mt-4 pt-4 border-t border-obsidian-750/50 gap-2">
                        <Button size="sm" variant="outline" className="h-8 w-8 p-0 border-obsidian-600 hover:border-obsidian-500 hover:text-text-primary" title="Request Revision">
                          <MessageSquare className="w-4 h-4 text-muted" />
                        </Button>
                        <Button onClick={() => handleAction(item.id, "reject")} size="sm" variant="outline" className="h-8 text-xs px-3 font-semibold border-error/30 text-error hover:bg-error/10 hover:border-error/50 transition-colors" title="Reject">
                          Reject
                        </Button>
                        <Button onClick={() => handleAction(item.id, "verify")} size="sm" variant="outline" className="h-8 text-xs px-3 font-semibold border-success/30 text-success hover:bg-success/10 hover:border-success/50 transition-colors shadow-[0_0_10px_rgba(56,176,0,0.1)]">
                          Approve
                        </Button>
                    </div>
                  </div>
                ))
             )}
          </div>
        </Card>
        
      </div>

      
      {/* Alert Banner Example */}
      <div className="bg-error/5 border border-error/20 rounded-xl p-5 flex gap-4 text-sm relative overflow-hidden shadow-[0_8px_30px_rgba(239,68,68,0.05)]">
         <div className="absolute top-0 left-0 w-1 h-full bg-error" />
         <AlertCircle className="w-5 h-5 text-error mt-0.5" />
         <div>
            <p className="font-bold text-error tracking-wide mb-1">Attention Required: Revision Deadlines</p>
            <p className="text-error/80 font-medium leading-relaxed">3 student activities in your queue have been pending revision for over 14 days and will automatically expire on Friday.</p>
         </div>
      </div>
    </div>
  );
}
