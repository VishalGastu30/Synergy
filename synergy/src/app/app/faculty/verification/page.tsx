"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, FileText, ChevronRight, User } from "lucide-react";

const mockQueue = [
  {
    id: "1",
    student: "Rahul Sharma",
    avatar: "https://i.pravatar.cc/150?img=11",
    activity: "React Workshop",
    description: "Attended a 2-day advanced React workshop focusing on Concurrent mode and Server Components.",
    date: "2024-03-25",
    proofLink: "https://example.com/cert/123",
  },
  {
    id: "2",
    student: "Aditi Desai",
    avatar: "https://i.pravatar.cc/150?img=5",
    activity: "Open Source Contribution",
    description: "Merged PR into Next.js core repository fixing a minor Hydration issue in Link element.",
    date: "2024-03-24",
    proofLink: "https://github.com/vercel/next.js/pulls/123",
  },
  {
    id: "3",
    student: "Priya Patel",
    avatar: "https://i.pravatar.cc/150?img=9",
    activity: "Frontend Mentor Challenge",
    description: "Built a responsive REST Countries API with color theme switcher.",
    date: "2024-03-23",
    proofLink: "https://frontendmentor.io/solutions/123",
  }
];

export default function BulkVerification() {
  const [cards, setCards] = useState(mockQueue);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);

  const handleSwipe = (dir: "left" | "right") => {
    setDirection(dir);
    setTimeout(() => {
      setCards((prev) => prev.slice(1));
      setDirection(null);
    }, 400); // Wait for exit animation
  };

  const currentCard = cards[0];

  return (
    <div className="max-w-4xl mx-auto space-y-8 flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight">Rapid Verification</h1>
          <p className="text-muted font-medium">Swipe right to approve, left to request revision.</p>
        </div>
        <div className="text-right">
           <Badge variant="teal" className="text-sm px-4 py-1.5">{cards.length} Remaining</Badge>
        </div>
      </div>

      <div className="flex-1 relative flex items-center justify-center -mt-10">
        
        {cards.length === 0 ? (
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="text-center"
           >
              <div className="w-24 h-24 bg-success/10 rounded-full flex items-center justify-center text-success mx-auto mb-6 shadow-[0_0_30px_rgba(56,176,0,0.2)]">
                 <Check className="w-12 h-12" />
              </div>
              <h2 className="text-2xl font-display font-bold text-text-primary mb-2">Queue Cleared!</h2>
              <p className="text-muted">You've verified all pending activities.</p>
           </motion.div>
        ) : (
          <div className="relative w-full max-w-lg h-[500px]">
            {/* Background stack visual effect */}
            {cards.length > 1 && (
               <div className="absolute top-4 w-full h-full bg-obsidian-800/50 rounded-2xl border border-obsidian-750/30 scale-[0.95] translate-y-4 z-0 shadow-inner" />
            )}
            {cards.length > 2 && (
               <div className="absolute top-8 w-full h-full bg-obsidian-800/30 rounded-2xl border border-obsidian-750/10 scale-[0.90] translate-y-8 z-[-1] shadow-inner" />
            )}

            <AnimatePresence>
              {currentCard && (
                <motion.div
                  key={currentCard.id}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ 
                    opacity: 0, 
                    x: direction === "right" ? 300 : -300, 
                    rotate: direction === "right" ? 15 : -15,
                    transition: { duration: 0.4 }
                  }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(e, { offset, velocity }) => {
                    const swipeThreshold = 100;
                    if (offset.x > swipeThreshold) {
                      handleSwipe("right");
                    } else if (offset.x < -swipeThreshold) {
                      handleSwipe("left");
                    }
                  }}
                  whileDrag={{ scale: 1.05, cursor: "grabbing" }}
                  className="absolute inset-0 w-full h-full z-10 cursor-grab active:cursor-grabbing"
                >
                  <Card className="glass-card w-full h-full p-8 border-obsidian-750 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-obsidian-900 overflow-hidden relative group">
                    {/* Glow indicators on hover/drag (simulated) */}
                    <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-error/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-success/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                    <div>
                      <div className="flex items-center gap-4 mb-8 pb-6 border-b border-obsidian-750">
                        <div className="w-16 h-16 rounded-full overflow-hidden bg-obsidian-800 border-2 border-gold/30">
                           <img src={currentCard.avatar} alt="Avatar" className="w-full h-full object-cover pointer-events-none" />
                        </div>
                        <div>
                           <h3 className="text-xl font-bold text-text-primary">{currentCard.student}</h3>
                           <p className="text-sm font-bold text-muted uppercase tracking-wider">{new Date(currentCard.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      
                      <div className="mb-2">
                         <span className="text-[10px] font-bold text-teal bg-teal/10 px-2 py-1 rounded uppercase tracking-widest">Activity Title</span>
                         <h2 className="text-2xl font-bold text-text-primary mt-2">{currentCard.activity}</h2>
                      </div>
                      
                      <p className="text-muted leading-relaxed font-medium mt-4 line-clamp-4">
                         {currentCard.description}
                      </p>
                    </div>

                    <div className="space-y-6">
                      <a 
                         href={currentCard.proofLink} 
                         target="_blank" 
                         rel="noreferrer"
                         className="flex items-center justify-between p-4 rounded-xl bg-obsidian-800 border border-obsidian-750 hover:border-gold/30 hover:bg-obsidian-800/80 transition-colors cursor-pointer group/link"
                         onPointerDown={(e) => e.stopPropagation()} // Prevent drag when clicking link
                      >
                         <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-gold" />
                            <span className="text-sm font-semibold text-text-primary group-hover/link:text-gold transition-colors">Review Attached Proof</span>
                         </div>
                         <ChevronRight className="w-4 h-4 text-muted group-hover/link:translate-x-1 transition-transform" />
                      </a>
                      
                      <div className="flex justify-between gap-4">
                         <Button 
                            variant="outline" 
                            className="flex-1 h-16 border-error/30 text-error hover:bg-error/10 hover:border-error/50 font-bold tracking-wider relative overflow-hidden group/btn"
                            onClick={() => handleSwipe("left")}
                            onPointerDown={(e) => e.stopPropagation()}
                         >
                            <div className="absolute inset-0 bg-error/10 scale-0 group-hover/btn:scale-100 transition-transform rounded-lg origin-center" />
                            <X className="w-6 h-6 mr-2 relative z-10" /> Reject
                         </Button>
                         <Button 
                            variant="outline" 
                            className="flex-1 h-16 border-success/30 text-success hover:bg-success/10 hover:border-success/50 font-bold tracking-wider relative overflow-hidden group/btn"
                            onClick={() => handleSwipe("right")}
                            onPointerDown={(e) => e.stopPropagation()}
                         >
                            <div className="absolute inset-0 bg-success/10 scale-0 group-hover/btn:scale-100 transition-transform rounded-lg origin-center" />
                            <Check className="w-6 h-6 mr-2 relative z-10" /> Verify
                         </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
