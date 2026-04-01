"use client";

import { useState, useEffect } from "react";
import { Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "@/lib/api";

export function NotificationBell() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Poll for notifications
    const fetchNotifs = () => {
      api.get('/notifications')
         .then(res => setNotifications(res))
         .catch(() => {});
    };
    fetchNotifs();
    const interval = setInterval(fetchNotifs, 30000);
    return () => clearInterval(interval);
  }, []);

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const handleMarkAsRead = async (id: string) => {
     try {
        await api.patch(`/notifications/${id}/read`);
        setNotifications(prev => prev.filter(n => n.id !== id));
     } catch (e) {}
  };

  return (
    <div className="relative z-50">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-10 h-10 rounded-full bg-obsidian-800 flex items-center justify-center text-muted hover:text-text-primary transition-colors border border-obsidian-750/50 hover:border-gold/30 hover:gold-glow"
      >
        <Bell className="w-[18px] h-[18px]" />
        {unreadCount > 0 && (
          <span className="absolute top-[1px] right-[1px] w-2.5 h-2.5 bg-error border-2 border-obsidian-800 rounded-full" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute right-0 mt-3 w-80 glass-card overflow-hidden z-[60]"
          >
            <div className="p-4 border-b border-obsidian-750/50 flex justify-between items-center bg-obsidian-800/50">
              <h3 className="font-semibold text-text-primary text-sm">Notifications</h3>
              {unreadCount > 0 && <span className="text-[10px] uppercase font-bold tracking-widest text-gold bg-gold/10 px-2 py-0.5 rounded-full">{unreadCount} unread</span>}
            </div>
            
            <div className="max-h-[320px] overflow-y-auto custom-scrollbar">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-muted text-sm">
                  You're all caught up!
                </div>
              ) : (
                notifications.map(notif => (
                  <div key={notif.id} className={`p-4 border-b border-obsidian-750/50 last:border-0 hover:bg-gold/5 transition-colors flex gap-3 ${!notif.is_read ? 'bg-obsidian-750/30' : ''}`}>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-text-primary font-medium truncate">{notif.title}</p>
                      <p className="text-xs text-muted mt-1 line-clamp-2 leading-relaxed">{notif.message}</p>
                      <p className="text-[10px] text-muted mt-2 uppercase tracking-wide">{new Date(notif.created_at).toLocaleString()}</p>
                    </div>
                    {!notif.is_read && (
                      <button 
                        onClick={() => handleMarkAsRead(notif.id)}
                        className="text-xs font-semibold text-teal hover:text-teal/80 transition-colors shrink-0 h-fit"
                      >
                        Mark read
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
