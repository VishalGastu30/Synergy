"use client";

import { useAuthStore } from "@/store/authStore";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Bookmark, MapPin, Search, SlidersHorizontal, Star, MessageSquare, Briefcase, ChevronRight, CheckCircle2, Code } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const talentPool: any[] = [
  { id: '1', name: 'Rahul Sharma', avatarUrl: 'https://i.pravatar.cc/150?u=rahul', department: 'Computer Science', targetRole: 'Systems Engineer', compatibility: 94, skills: ['React', 'Node.js', 'System Design', 'PostgreSQL'], skillScore: 92 },
  { id: '2', name: 'Zahra Khan', avatarUrl: 'https://i.pravatar.cc/150?u=zahra', department: 'Information Tech', targetRole: 'Frontend Developer', compatibility: 89, skills: ['UI/UX', 'React', 'Figma', 'TypeScript'], skillScore: 88 },
  { id: '3', name: 'Alex Wong', avatarUrl: 'https://i.pravatar.cc/150?u=alex', department: 'Data Science', targetRole: 'Data Scientist', compatibility: 96, skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow'], skillScore: 85 },
  { id: '4', name: 'Aditi Desai', avatarUrl: 'https://i.pravatar.cc/150?u=aditi', department: 'Computer Science', targetRole: 'Systems Engineer', compatibility: 82, skills: ['Java', 'Spring Boot', 'Microservices'], skillScore: 78 }
];

export default function RecruiterDiscoveryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("All Roles");
  const [selectedCandidate, setSelectedCandidate] = useState<typeof talentPool[0] | null>(null);

  const filteredTalent = talentPool.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.skills.map((s: string) => s.toLowerCase()).includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === "All Roles" || t.targetRole === selectedRole;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col xl:flex-row gap-6">
      
      {/* Left Column: Search & List */}
      <div className="flex-1 flex flex-col gap-6 xl:max-w-md h-full">
        <div>
           <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight flex items-center gap-3">
             <div className="w-10 h-10 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center text-teal shadow-[0_4px_10px_rgba(107,144,128,0.1)]">
                <Search className="w-5 h-5" />
             </div>
             Talent Discovery Engine
           </h1>
           <p className="text-muted font-medium text-sm">Identify top vetted candidates mathematically matched to your open roles.</p>
        </div>

        <Card className="glass-card p-4 border-obsidian-750 shrink-0">
          <div className="flex gap-3 mb-4">
             <div className="relative flex-1 group">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-teal transition-colors" />
               <input 
                 type="text" 
                 placeholder="Search by skill (e.g., React, ML) or name..."
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 className="w-full h-11 bg-obsidian-900 border border-obsidian-750/50 rounded-xl pl-11 pr-4 text-sm font-medium text-text-primary focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal/30 transition-all shadow-inner"
               />
             </div>
             <Button variant="outline" className="w-11 px-0 h-11 hover:border-teal hover:text-teal hover:bg-teal/5 transition-all">
               <SlidersHorizontal className="w-4 h-4" />
             </Button>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            <Badge variant="teal" className="cursor-pointer shrink-0 py-1.5 px-3">Match: Systems Engineer</Badge>
            <Badge variant="default" className="cursor-pointer shrink-0 py-1.5 px-3 border-obsidian-750 hover:bg-obsidian-800 transition-colors">Department: CS</Badge>
            <Badge variant="default" className="cursor-pointer shrink-0 py-1.5 px-3 border-obsidian-750 hover:bg-obsidian-800 transition-colors">Grad: 2025</Badge>
          </div>
        </Card>

        {/* Candidate List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-obsidian-700 scrollbar-track-transparent">
          {filteredTalent.length === 0 ? (
             <div className="text-center p-8 text-muted font-medium italic bg-obsidian-800/30 rounded-2xl border border-obsidian-800">No candidates match your criteria.</div>
          ) : (
             filteredTalent.map(candidate => (
               <Card 
                 key={candidate.id} 
                 onClick={() => setSelectedCandidate(candidate)}
                 hoverEffect
                 className={`p-4 cursor-pointer transition-all border ${selectedCandidate?.id === candidate.id ? 'border-teal bg-teal/5 shadow-[0_0_20px_rgba(107,144,128,0.15)] scale-[1.02]' : 'border-obsidian-750 bg-obsidian-900 hover:border-obsidian-600 hover:bg-obsidian-800/50'}`}
               >
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-obsidian-800 shrink-0 border border-obsidian-750 shadow-inner">
                      {candidate.avatarUrl ? (
                        <img src={candidate.avatarUrl} alt={candidate.name} className="w-full h-full object-cover" />
                      ) : (
                        <span className="w-full h-full flex items-center justify-center font-bold text-muted">{candidate.name[0]}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                       <h3 className="font-bold text-text-primary truncate">{candidate.name}</h3>
                       <p className="text-[11px] uppercase tracking-wider font-bold text-muted mt-0.5 truncate">{candidate.department}</p>
                       <div className="flex items-center gap-2 mt-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-teal bg-teal/10 px-2.5 py-1 rounded-md border border-teal/20 shadow-[0_0_10px_rgba(107,144,128,0.1)]">{candidate.compatibility}% Match</span>
                       </div>
                    </div>
                 </div>
               </Card>
             ))
          )}
        </div>
      </div>

      {/* Right Column: Detail View */}
      <Card className="flex-[2] overflow-hidden glass-card hidden xl:flex flex-col relative">
         <AnimatePresence mode="wait">
            {selectedCandidate ? (
              <motion.div 
                key={selectedCandidate.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="flex-1 flex flex-col overflow-y-auto"
              >
                 <div className="h-44 bg-gradient-to-r from-obsidian-800 via-obsidian-800 to-teal/10 relative border-b border-obsidian-750/50">
                    <div className="absolute -bottom-14 left-8 w-28 h-28 rounded-2xl overflow-hidden border-4 border-obsidian-900 bg-obsidian-800 shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
                      {selectedCandidate.avatarUrl ? (
                         <img src={selectedCandidate.avatarUrl} alt={selectedCandidate.name} className="w-full h-full object-cover" />
                      ) : (
                         <span className="w-full h-full flex items-center justify-center text-3xl font-bold text-muted">{selectedCandidate.name[0]}</span>
                      )}
                    </div>
                    <div className="absolute top-6 right-6 flex gap-3">
                       <Button size="sm" variant="outline" className="border-teal/30 hover:border-teal hover:bg-teal/10 text-teal font-semibold shadow-[0_0_15px_rgba(107,144,128,0.1)]">
                          <Bookmark className="w-4 h-4 mr-2" /> Save to Pipeline
                       </Button>
                       <Button size="sm" className="bg-gold text-obsidian-900 hover:bg-gold-soft font-bold border border-gold hover:shadow-[0_0_15px_rgba(212,163,115,0.4)] transition-all">
                          <MessageSquare className="w-4 h-4 mr-2" /> Message Candidate
                       </Button>
                    </div>
                 </div>

                 <div className="pt-20 px-8 pb-8">
                    <div className="flex justify-between items-start mb-8">
                       <div>
                          <h2 className="text-3xl font-display font-bold text-text-primary mb-1 tracking-tight">{selectedCandidate.name}</h2>
                          <p className="text-muted text-sm font-semibold uppercase tracking-wider">{selectedCandidate.department}</p>
                       </div>
                       <Card className="flex items-center gap-6 px-6 py-4 bg-obsidian-900/50 border-obsidian-750/50 shadow-inner">
                          <div>
                            <p className="text-[10px] text-muted uppercase tracking-widest font-bold mb-1">Rank Score</p>
                            <p className="text-3xl font-bold text-text-primary">{selectedCandidate.skillScore}</p>
                          </div>
                          <div className="w-px h-10 bg-obsidian-750/30"></div>
                          <div>
                            <p className="text-[10px] text-muted uppercase tracking-widest font-bold mb-1">Suitability</p>
                            <p className="text-3xl font-bold text-teal">{selectedCandidate.compatibility}<span className="text-lg text-teal/70">%</span></p>
                          </div>
                       </Card>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                       <div className="space-y-6">
                          <div>
                             <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 border-b border-obsidian-800 pb-3 flex items-center gap-2">
                               <CheckCircle2 className="w-4 h-4 text-teal" /> Verified Skills
                             </h3>
                             <div className="flex flex-wrap gap-2">
                                {selectedCandidate.skills.map((skill: string) => (
                                  <Badge key={skill} variant="default" className="px-3 py-1.5 bg-obsidian-900 border-obsidian-750 shadow-inner text-text-primary">
                                    {skill}
                                  </Badge>
                                ))}
                             </div>
                          </div>

                          <div>
                             <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 border-b border-obsidian-800 pb-3">
                               Growth Velocity
                             </h3>
                             <div className="bg-obsidian-900/50 border border-obsidian-750 rounded-xl p-5 shadow-inner">
                                <p className="text-sm font-medium text-muted mb-3 leading-relaxed">Trend Analysis showing a <span className="text-gold font-bold">high learning velocity</span> over the last 6 months.</p>
                                <div className="h-2.5 w-full bg-obsidian-900 rounded-full overflow-hidden shadow-inner border border-obsidian-800">
                                   <div className="h-full bg-gradient-to-r from-teal to-gold w-[85%] relative border-r border-gold shadow-[0_0_10px_rgba(212,163,115,0.5)]"></div>
                                </div>
                             </div>
                          </div>
                       </div>

                       <div>
                          <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 border-b border-obsidian-800 pb-3 flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-gold" /> Evidence Portfolio
                          </h3>
                          <div className="space-y-4">
                             {[1, 2, 3].map((item) => (
                                <div key={item} className="flex gap-4 p-4 rounded-xl border border-obsidian-750 bg-obsidian-900/50 hover:bg-obsidian-800 transition-colors cursor-pointer group shadow-inner">
                                   <div className="w-12 h-12 rounded-xl bg-obsidian-800 flex items-center justify-center shrink-0 border border-obsidian-700 text-muted group-hover:text-gold group-hover:border-gold/30 group-hover:bg-gold/5 transition-all">
                                      {item === 1 ? <Code className="w-5 h-5"/> : <Briefcase className="w-5 h-5" />}
                                   </div>
                                   <div className="flex flex-col justify-center">
                                      <h4 className="text-sm font-bold text-text-primary mb-1 group-hover:text-gold transition-colors">Portfolio Artifact #{item}</h4>
                                      <p className="text-[11px] font-semibold text-muted tracking-wide flex items-center gap-1">
                                        <CheckCircle2 className="w-3 h-3 text-success" /> Verified • Score: 98/100
                                      </p>
                                   </div>
                                </div>
                             ))}
                          </div>
                       </div>
                    </div>
                 </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-muted p-8 text-center bg-obsidian-900/30">
                 <div className="w-24 h-24 rounded-full bg-obsidian-800 flex items-center justify-center mb-6 border border-obsidian-750 shadow-inner">
                   <div className="w-16 h-16 rounded-full bg-obsidian-900 flex items-center justify-center border border-obsidian-700">
                     <Search className="w-8 h-8 text-muted/50" />
                   </div>
                 </div>
                 <h2 className="text-2xl font-display font-bold text-text-primary mb-3">Select a Candidate</h2>
                 <p className="max-w-md text-sm font-medium leading-relaxed">Click on a candidate profile from the discovery list to view their cryptographically verified credentials, skill matrices, and proof-of-work portfolio.</p>
              </div>
            )}
         </AnimatePresence>
      </Card>

    </div>
  );
}
