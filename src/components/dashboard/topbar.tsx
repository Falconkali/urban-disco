"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, Menu, User, CreditCard, LogOut, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { mockUser, mockNotifications } from "@/lib/mock-data";
import { useAuth } from "@/hooks/use-auth";

interface TopbarProps {
  onMobileMenuToggle: () => void;
  sidebarCollapsed: boolean;
}

export default function Topbar({ onMobileMenuToggle, sidebarCollapsed }: TopbarProps) {
  const { user, logout } = useAuth();
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = mockNotifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const planLabel =
    mockUser.plan === "creator_pro"
      ? "Creator Pro"
      : mockUser.plan === "survival_ai"
      ? "Survival AI"
      : "Starter";

  return (
    <header
      className={cn(
        "fixed top-0 right-0 z-30 flex h-16 items-center gap-4 border-b border-white/5 px-4 md:px-6 glass transition-all duration-300",
        sidebarCollapsed ? "md:left-16" : "md:left-60",
        "left-0"
      )}
    >
      {/* Mobile menu toggle */}
      <button
        onClick={onMobileMenuToggle}
        className="md:hidden flex items-center justify-center h-9 w-9 rounded-lg hover:bg-white/5 text-zinc-400 transition-colors"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <input
          type="text"
          placeholder="Search anything..."
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className={cn(
            "w-full rounded-lg border bg-white/5 py-2 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 outline-none transition-all duration-200",
            searchFocused
              ? "border-violet-500/50 bg-white/[0.07] shadow-[0_0_20px_rgba(139,92,246,0.1)]"
              : "border-white/5"
          )}
        />
      </div>

      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => {
              setNotifOpen(!notifOpen);
              setProfileOpen(false);
            }}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-80 rounded-xl glass-strong border border-white/10 shadow-2xl overflow-hidden"
              >
                <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
                  <span className="text-sm font-semibold text-white">Notifications</span>
                  <span className="text-xs text-zinc-500">{unreadCount} unread</span>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {mockNotifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={cn(
                        "flex gap-3 px-4 py-3 border-b border-white/5 last:border-0 transition-colors hover:bg-white/5",
                        !notif.read && "bg-violet-500/5"
                      )}
                    >
                      <div
                        className={cn(
                          "mt-0.5 h-2 w-2 shrink-0 rounded-full",
                          notif.type === "success" && "bg-emerald-500",
                          notif.type === "warning" && "bg-amber-500",
                          notif.type === "info" && "bg-blue-500",
                          notif.type === "danger" && "bg-red-500"
                        )}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">{notif.title}</p>
                        <p className="text-xs text-zinc-400 line-clamp-2 mt-0.5">{notif.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div ref={profileRef} className="relative">
          <button
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-white/5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 text-sm font-bold text-white uppercase select-none">
              {user?.name ? user.name.charAt(0) : "U"}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-white leading-tight">{user?.name || "User"}</p>
              <p className="text-[11px] text-zinc-500 leading-tight">{planLabel}</p>
            </div>
            <ChevronDown className="hidden sm:block h-4 w-4 text-zinc-500" />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-56 rounded-xl glass-strong border border-white/10 shadow-2xl overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-white/5">
                  <p className="text-sm font-semibold text-white">{user?.name || "User"}</p>
                  <p className="text-xs text-zinc-400">{user?.email || ""}</p>
                  <span className="mt-1.5 inline-block rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] font-semibold text-violet-400">
                    {planLabel}
                  </span>
                </div>
                <div className="py-1">
                  {[
                    { icon: User, label: "Profile", href: "/settings" },
                    { icon: CreditCard, label: "Billing", href: "/settings" },
                  ].map((item) => (
                    <button
                      key={item.label}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="border-t border-white/5 py-1">
                  <button 
                    onClick={logout}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-zinc-400 transition-colors hover:bg-red-500/10 hover:text-red-400 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
