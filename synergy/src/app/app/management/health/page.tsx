"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Activity, ShieldCheck, Clock, Users } from "lucide-react";

export default function DeptHealthPage() {
  const depts = [
    { name: "Computer Science", active: 94, pending: 120, time: "4.2 hrs", faculty: 12 },
    { name: "Electrical Eng", active: 82, pending: 340, time: "48 hrs", faculty: 6 },
    { name: "Mechanical Eng", active: 60, pending: 89, time: "72 hrs", faculty: 5 },
    { name: "Data Science", active: 98, pending: 12, time: "1.5 hrs", faculty: 8 },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div>
         <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight flex items-center gap-3">
           <div className="w-10 h-10 rounded-xl bg-success/10 border border-success/20 flex items-center justify-center text-success shadow-[0_4px_10px_rgba(56,176,0,0.1)]">
              <Activity className="w-5 h-5" />
           </div>
           Department Health
         </h1>
         <p className="text-muted font-medium text-sm">Monitor verification pipeline efficiency and faculty engagement across departments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <Card className="glass-card p-6 border-obsidian-750 flex flex-col justify-between" hoverEffect>
           <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-2">Platform Average</h3>
           <p className="text-3xl font-bold text-text-primary mb-1">26 hrs</p>
           <p className="text-[11px] font-bold text-success">Time to verify proof</p>
         </Card>
      </div>

      <Card className="glass-card border-obsidian-750 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-obsidian-800 bg-obsidian-900/50">
              <th className="p-4 text-[11px] font-bold text-muted uppercase tracking-wider">Department</th>
              <th className="p-4 text-[11px] font-bold text-muted uppercase tracking-wider">Engagement</th>
              <th className="p-4 text-[11px] font-bold text-muted uppercase tracking-wider">Pending Proofs</th>
              <th className="p-4 text-[11px] font-bold text-muted uppercase tracking-wider">Avg Turnaround</th>
              <th className="p-4 text-[11px] font-bold text-muted uppercase tracking-wider">Active Faculty</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-obsidian-800">
            {depts.map((dept) => (
              <tr key={dept.name} className="hover:bg-obsidian-800/50 transition-colors">
                <td className="p-4 font-bold text-text-primary text-sm">{dept.name}</td>
                <td className="p-4">
                   <div className="flex items-center gap-2">
                     <div className="w-full h-1.5 bg-obsidian-800 rounded-full overflow-hidden max-w-[100px]">
                       <div className="h-full bg-teal" style={{ width: `${dept.active}%` }} />
                     </div>
                     <span className="text-xs font-bold text-muted">{dept.active}%</span>
                   </div>
                </td>
                <td className="p-4">
                  <Badge variant={dept.pending > 200 ? "error" : "teal"} className="text-xs tracking-wider">{dept.pending}</Badge>
                </td>
                <td className="p-4 font-semibold text-sm text-text-primary">{dept.time}</td>
                <td className="p-4 font-semibold text-sm text-muted">{dept.faculty} nodes</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
