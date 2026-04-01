"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Sparkles, Edit3, Send, ChevronRight, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function StudentJournal() {
  const [journalEntry, setJournalEntry] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [insight, setInsight] = useState<string | null>(null);

  const handleAnalyze = () => {
    if (!journalEntry.trim()) return;
    setIsAnalyzing(true);
    setInsight(null);
    
    // Simulate AI analysis delay
    setTimeout(() => {
      setInsight("Your reflections show strong growth in technical problem solving, particularly around state management. Consider formalizing this into a verifiable 'React Architecture' activity to boost your ledger standing.");
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight">Reflection Journal</h1>
        <p className="text-muted font-medium">Capture your daily learning. Pathfinder AI will help extract verifiable skills from your thoughts.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Editor Area */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-card p-6 border-obsidian-750/50 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
             <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                   <Edit3 className="w-5 h-5 text-gold" />
                   <h2 className="text-lg font-semibold text-text-primary">New Entry</h2>
                </div>
                <span className="text-[11px] font-bold text-muted uppercase tracking-wider">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span>
             </div>
             
             <textarea 
                value={journalEntry}
                onChange={(e) => setJournalEntry(e.target.value)}
                placeholder="What did you learn or build today? What challenges did you face?..."
                className="w-full h-64 bg-transparent border-none focus:outline-none focus:ring-0 text-text-primary placeholder:text-muted/50 resize-none font-medium text-lg leading-relaxed"
             />

             <div className="flex justify-end pt-4 border-t border-obsidian-750/50 mt-4">
                <Button 
                   onClick={handleAnalyze} 
                   disabled={!journalEntry.trim() || isAnalyzing}
                   className="gap-2 font-semibold tracking-wide"
                >
                   {isAnalyzing ? "Extracting Skills..." : "Analyze & Extract Skills"}
                   <Sparkles className="w-4 h-4 ml-1" />
                </Button>
             </div>
          </Card>

          <AnimatePresence>
             {insight && (
               <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 rounded-xl border border-gold/30 bg-gold/5 shadow-[0_0_20px_rgba(212,163,115,0.1)] relative overflow-hidden"
               >
                  <div className="absolute top-0 left-0 w-1 h-full bg-gold" />
                  <div className="flex gap-4">
                     <div className="mt-1 bg-gold/10 p-2 rounded-lg text-gold h-fit border border-gold/20">
                        <Sparkles className="w-5 h-5" />
                     </div>
                     <div>
                        <h4 className="font-semibold text-text-primary mb-1">Pathfinder Insight</h4>
                        <p className="text-sm text-muted leading-relaxed mb-4">{insight}</p>
                        <Button variant="outline" size="sm" className="h-8 text-xs font-semibold hover:border-gold hover:text-gold transition-colors">
                           Draft Activity from this insight <ChevronRight className="w-3 h-3 ml-1" />
                        </Button>
                     </div>
                  </div>
               </motion.div>
             )}
          </AnimatePresence>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
           <Card className="glass-card p-6">
              <h3 className="font-semibold text-text-primary flex items-center gap-2 mb-4">
                 <BookOpen className="w-4 h-4 text-teal" />
                 Recent Entries
              </h3>
              
              <div className="space-y-4">
                 {[1, 2, 3].map((i) => (
                    <div key={i} className="group p-3 rounded-lg border border-obsidian-750 hover:border-teal/30 hover:bg-teal/5 cursor-pointer transition-all">
                       <h4 className="text-sm border-b border-obsidian-750 pb-2 mb-2 font-medium text-text-primary group-hover:text-teal transition-colors truncate">
                          Refactoring the database layer
                       </h4>
                       <p className="text-[10px] text-muted font-bold uppercase tracking-wider flex justify-between">
                          <span>{new Date(Date.now() - i * 86400000).toLocaleDateString()}</span>
                          <span className="text-teal opacity-0 group-hover:opacity-100 transition-opacity">1 Skill Extracted</span>
                       </p>
                    </div>
                 ))}
              </div>
           </Card>

           <Card className="glass-card p-6 bg-gradient-to-br from-obsidian-800 to-obsidian-900 border-obsidian-750/80">
              <h3 className="font-semibold text-text-primary mb-2">Why journal?</h3>
              <p className="text-sm text-muted leading-relaxed mb-4">
                 Consistent reflection is proven to accelerate learning. Pathfinder analyzes your entries to automatically track implicit skills you might forget to log.
              </p>
           </Card>
        </div>
      </div>
    </div>
  );
}
