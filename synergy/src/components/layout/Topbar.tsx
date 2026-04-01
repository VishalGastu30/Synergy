"use client";

import { useAuthStore } from "@/store/authStore";
import { UserSession } from "@/lib/roleRouter";
import { Bell, Search, Settings, LogOut, Command } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { NotificationBell } from "./NotificationBell";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Topbar({ user }: { user: UserSession }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const logout = useAuthStore((s) => s.logout);
  const router = useRouter();
  
  const settingsHref = `/app/${user.role.toLowerCase()}/settings`;
  
  // Quick command to dispatch custom event to open CommandPalette
  // React standard way is global state or contexts, but for isolated component triggering keyboard event works.
  const handleCmdK = () => {
    document.dispatchEvent(new KeyboardEvent('keydown', {'key': 'k', 'metaKey': true}));
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="h-20 bg-obsidian-900/80 backdrop-blur-md border-b border-obsidian-800 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-20">
      <div className="flex-1 md:flex-none">
        {/* Mobile menu trigger will go here if needed */}
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={handleCmdK}
          className="hidden md:flex items-center gap-2 h-9 px-4 bg-obsidian-800 hover:bg-obsidian-750 border border-obsidian-700 hover:border-gold/30 rounded-full transition-colors group cursor-text shadow-inner"
        >
          <Search className="w-4 h-4 text-muted group-hover:text-gold transition-colors" />
          <span className="text-sm font-medium text-muted mr-4">Search...</span>
          <div className="flex items-center gap-1 text-[10px] text-muted font-bold tracking-widest px-1.5 py-0.5 bg-obsidian-900 border border-obsidian-750/50 rounded shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
            ⌘ K
          </div>
        </button>

        <NotificationBell />

        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-3 focus:outline-none"
          >
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-text-primary mt-0.5">{user.name}</p>
              <p className="text-[10px] uppercase font-bold tracking-wider text-muted">{user.role}</p>
            </div>
            <div className="ring-2 ring-transparent hover:ring-gold/30 hover:scale-105 rounded-full transition-all">
               <Avatar size="sm" alt={user.name} />
            </div>
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-3 w-56 glass-card overflow-hidden py-1 border border-obsidian-750 shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
              >
                <div className="px-4 py-3 border-b border-obsidian-750/50 md:hidden bg-obsidian-900/50">
                  <p className="text-sm font-bold text-text-primary">{user.name}</p>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-muted">{user.role}</p>
                </div>
                <Link 
                  href={settingsHref}
                  onClick={() => setDropdownOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-muted hover:text-text-primary hover:bg-gold/5 transition-colors group"
                >
                  <Settings className="w-4 h-4 group-hover:text-gold transition-colors" />
                  Settings
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-error/80 hover:text-error hover:bg-error/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sign out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
