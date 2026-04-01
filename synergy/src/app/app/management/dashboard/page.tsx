"use client";

import { useAuthStore } from "@/store/authStore";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { analytics } from "@/mock/analytics";
const mockSignups: any[] = [];
const mentors: any[] = [];
import { BadgeAwards } from "@/components/ui/BadgeAwards";
import { TrendingUp, Users, Activity, Target, BarChart3, CheckCircle2, XCircle, FileText, Medal } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ManagementDashboard() {
  const user = useAuthStore(s => s.user);
  const router = useRouter();

  const pendingFaculty = mockSignups.filter(s => s.type === "faculty" && s.status === "pending");
  const topMentors = [...mentors].sort((a, b) => b.feedbackScore - a.feedbackScore).slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight">Performance Overview</h1>
          <p className="text-muted font-medium">University-wide skill accumulation and placement readiness metrics.</p>
        </div>
        <Button 
          variant="outline" 
          className="gap-2 font-semibold hover:border-gold hover:text-gold transition-colors shadow-[0_4px_10px_rgba(0,0,0,0.1)] hover:shadow-[0_0_15px_rgba(212,163,115,0.2)]"
          onClick={() => router.push("/app/management/analytics")}
        >
          <BarChart3 className="w-4 h-4" />
          View Global Analytics
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card p-6 flex flex-col justify-between group" hoverEffect>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-obsidian-800 border border-obsidian-750 flex items-center justify-center text-muted group-hover:scale-110 group-hover:text-text-primary transition-all">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div>
             <p className="text-muted text-[11px] font-bold uppercase tracking-wider mb-1">Total Students Enrolled</p>
             <h3 className="text-3xl font-bold text-text-primary">{analytics.students}</h3>
          </div>
        </Card>

        <Card className="glass-card p-6 flex flex-col justify-between group" hoverEffect>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center text-teal shadow-[0_4px_10px_rgba(107,144,128,0.1)] group-hover:scale-110 transition-transform">
              <Activity className="w-5 h-5" />
            </div>
            <Badge variant="success">+12% MoM</Badge>
          </div>
          <div>
            <p className="text-muted text-[11px] font-bold uppercase tracking-wider mb-1">Verified Activities</p>
            <h3 className="text-3xl font-bold text-text-primary">{analytics.verifiedActivities}</h3>
          </div>
        </Card>

        <Card className="glass-card p-6 flex flex-col justify-between group" hoverEffect>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold shadow-[0_4px_10px_rgba(212,163,115,0.1)] group-hover:scale-110 transition-transform">
              <Target className="w-5 h-5" />
            </div>
             <Badge variant="success">On Track</Badge>
          </div>
          <div>
            <p className="text-muted text-[11px] font-bold uppercase tracking-wider mb-1">Avg Readiness Score</p>
            <h3 className="text-3xl font-bold text-text-primary">{analytics.placementReadinessScore}<span className="text-lg text-muted font-medium">/100</span></h3>
          </div>
        </Card>

        <Card className="glass-card p-6 flex flex-col justify-between group" hoverEffect>
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 rounded-xl bg-success/10 border border-success/20 flex items-center justify-center text-success shadow-[0_4px_10px_rgba(56,176,0,0.1)] group-hover:scale-110 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div>
            <p className="text-muted text-[11px] font-bold uppercase tracking-wider mb-1">Active Departments</p>
            <h3 className="text-3xl font-bold text-text-primary">{analytics.departments}</h3>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <Card className="glass-card p-6 lg:col-span-2 min-h-[400px]">
            <h2 className="text-lg font-semibold text-text-primary mb-6">University Growth Trajectory</h2>
            <div className="h-72 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics.growthTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2D2D2D" vertical={false} />
                    <XAxis dataKey="month" stroke="#A3A3A3" tick={{ fill: '#A3A3A3', fontSize: 12, fontWeight: 500 }} axisLine={false} tickLine={false} />
                    <YAxis stroke="#A3A3A3" tick={{ fill: '#A3A3A3', fontSize: 12, fontWeight: 500 }} axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#131313', borderColor: '#2D2D2D', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.5)' }}
                      itemStyle={{ color: '#D4A373', fontWeight: 600 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      name="Readiness Score"
                      stroke="#D4A373" 
                      strokeWidth={3}
                      dot={{ fill: '#131313', stroke: '#D4A373', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, fill: '#D4A373', stroke: '#131313', strokeWidth: 2 }}
                    />
                  </LineChart>
               </ResponsiveContainer>
            </div>
         </Card>

         <Card className="glass-card p-6 flex flex-col">
            <h2 className="text-lg font-semibold text-text-primary mb-6">Department Heatmap</h2>
            <div className="flex-1 space-y-4">
               {analytics.departmentSkillHeatmap.map(dept => (
                 <div key={dept.department} className="space-y-2 group">
                    <div className="flex justify-between text-sm">
                       <span className="text-text-primary font-medium group-hover:text-gold transition-colors">{dept.department}</span>
                       <span className="text-gold font-bold">Top: React</span>
                    </div>
                    {/* Simulated Heatmap Bar */}
                    <div className="h-2.5 w-full rounded-full bg-obsidian-900 overflow-hidden flex shadow-inner border border-obsidian-750/30">
                       <div className="h-full bg-gold hover:opacity-80 transition-opacity" style={{ width: `${dept.React}%` }} title={`React: ${dept.React}%`} />
                       <div className="h-full bg-teal hover:opacity-80 transition-opacity" style={{ width: `${dept.Python}%` }} title={`Python: ${dept.Python}%`}/>
                       <div className="h-full bg-success/80 hover:opacity-100 transition-opacity" style={{ width: `${dept.ML}%` }} title={`ML: ${dept.ML}%`}/>
                    </div>
                 </div>
               ))}
            </div>   
               <div className="mt-8 pt-6 border-t border-obsidian-750/50">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-3">Skill Demand Forecast</h3>
                  <div className="flex flex-wrap gap-2">
                     <Badge variant="gold">System Design +40%</Badge>
                     <Badge variant="teal">PyTorch +25%</Badge>
                  </div>
               </div>
         </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Faculty Approvals Queue */}
        <Card className="glass-card p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-6 flex items-center gap-2">
            <Users className="w-5 h-5 text-teal" />
            Faculty Approvals Queue
            <span className="ml-auto bg-teal/10 text-teal border border-teal/20 text-xs py-1 px-3 font-semibold rounded-full shadow-[0_0_10px_rgba(107,144,128,0.1)]">{pendingFaculty.length} Pending</span>
          </h2>
          
          <div className="space-y-4">
            {pendingFaculty.length > 0 ? (
              pendingFaculty.map(req => (
                <div key={req.id} className="p-4 rounded-xl bg-obsidian-800 border border-obsidian-750 hover:border-teal/30 flex flex-col md:flex-row gap-4 items-center justify-between transition-colors">
                  <div className="flex-1">
                     <h4 className="font-semibold text-text-primary">{req.name}</h4>
                     <p className="text-[11px] uppercase tracking-wider font-bold text-muted mb-1 mt-0.5">{req.department} • {(req as any).employeeId}</p>
                     <p className="text-xs font-medium text-muted flex items-center gap-1 mt-2">
                        <FileText className="w-3.5 h-3.5" /> Proof: <a href="#" className="font-semibold text-gold hover:text-gold-soft hover:underline transition-colors">{req.proofUrl}</a>
                     </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" variant="outline" className="border-success/30 text-success font-semibold hover:bg-success/10 hover:border-success/50 px-3 transition-colors">
                      <CheckCircle2 className="w-4 h-4 mr-1" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" className="border-error/30 text-error font-semibold hover:bg-error/10 hover:border-error/50 px-3 transition-colors">
                      <XCircle className="w-4 h-4 mr-1" /> Reject
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted font-medium text-sm italic">No pending faculty requests.</p>
            )}
          </div>
        </Card>

        {/* Mentor Excellence Leaderboard */}
        <Card className="glass-card p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-6 flex items-center gap-2">
            <Medal className="w-5 h-5 text-gold" />
            Mentor Excellence Leaderboard
          </h2>
          
          <div className="space-y-4 overflow-hidden rounded-xl border border-obsidian-750/80 shadow-inner">
             <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-obsidian-900 text-muted">
                   <tr>
                      <th className="px-5 py-4 font-bold uppercase tracking-wider text-[11px]">Mentor</th>
                      <th className="px-5 py-4 font-bold uppercase tracking-wider text-[11px] text-center">Mentees</th>
                      <th className="px-5 py-4 font-bold uppercase tracking-wider text-[11px] text-center">Feedback</th>
                      <th className="px-5 py-4 font-bold uppercase tracking-wider text-[11px] text-right">Award</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-obsidian-750/50 bg-obsidian-800/50">
                   {topMentors.map((mentor, idx) => (
                      <tr key={mentor.id} className="hover:bg-obsidian-800 transition-colors">
                         <td className="px-5 py-4">
                            <p className="font-semibold text-text-primary">{mentor.name}</p>
                            <p className="text-[11px] uppercase tracking-wider font-bold text-muted mt-0.5">{mentor.specialization}</p>
                         </td>
                         <td className="px-5 py-4 text-center text-text-primary font-bold">{mentor.menteesCount}</td>
                         <td className="px-5 py-4 text-center text-gold font-bold">{mentor.feedbackScore}%</td>
                         <td className="px-5 py-4 text-right">
                           {idx === 0 && <BadgeAwards type="gold" />}
                           {idx === 1 && <BadgeAwards type="silver" />}
                           {idx === 2 && <BadgeAwards type="rising" />}
                         </td>
                      </tr>
                   ))}
                   {topMentors.length === 0 && (
                      <tr>
                         <td colSpan={4} className="px-5 py-8 text-center text-muted font-medium italic">Leaderboard is calculating...</td>
                      </tr>
                   )}
                </tbody>
             </table>
          </div>
        </Card>
      </div>

    </div>
  );
}
