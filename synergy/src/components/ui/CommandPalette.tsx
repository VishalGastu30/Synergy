"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Map, EyeOff, MessageSquare } from "lucide-react";
import { useRouter } from "next/navigation";

export const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const actions = [
    { id: "pathfinder", label: "Open Pathfinder AI", icon: Map, route: "/app/student/path" },
    { id: "assistant", label: "Ask AI Assistant", icon: MessageSquare, route: "/app/student/assistant" },
    { id: "ghost", label: "Toggle Ghost Mode", icon: EyeOff, route: "/app/student/settings" },
  ];

  const filtered = query === "" 
    ? actions 
    : actions.filter(a => a.label.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (route: string) => {
    setOpen(false);
    router.push(route);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-obsidian-900/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15 }}
            className="fixed left-1/2 top-[15%] -translate-x-1/2 w-full max-w-xl z-50"
          >
            <div className="bg-obsidian-800 border border-obsidian-750/50 rounded-xl shadow-[0_16px_48px_rgba(0,0,0,0.5)] overflow-hidden">
              <div className="flex items-center gap-3 px-4 border-b border-obsidian-750/50">
                <Search className="w-5 h-5 text-muted" />
                <input
                  type="text"
                  placeholder="Type a command or search..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full h-14 bg-transparent text-text-primary placeholder:text-muted focus:outline-none text-lg font-medium"
                  autoFocus
                />
                <div className="flex items-center gap-1 text-[10px] text-muted font-bold tracking-widest px-2 py-1 bg-obsidian-900 rounded">
                  ESC
                </div>
              </div>
              
              <div className="max-h-[300px] overflow-y-auto custom-scrollbar p-2">
                {filtered.length === 0 ? (
                  <div className="py-12 px-4 text-center text-sm text-muted">
                    No results found for "{query}"
                  </div>
                ) : (
                  <div className="flex flex-col gap-1">
                    {filtered.map((action) => (
                      <button
                        key={action.id}
                        onClick={() => handleSelect(action.route)}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm text-muted hover:text-text-primary hover:bg-gold/10 rounded-lg group transition-colors"
                      >
                        <action.icon className="w-4 h-4 text-muted group-hover:text-gold transition-colors" />
                        <span>{action.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
