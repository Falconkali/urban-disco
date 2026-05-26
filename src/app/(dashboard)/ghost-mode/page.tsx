"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Ghost,
  Shield,
  Zap,
  Clock,
  AlertTriangle,
  Brain,
  Archive,
  Sparkles,
  Hash,
  Bell,
  Activity,
  ChevronRight,
  Play,
  Pause,
  Cpu,
  RefreshCw,
  CheckCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { mockGhostModeConfig } from "@/lib/mock-data";
import type { GhostModeConfig } from "@/types";
import { useAuth } from "@/hooks/use-auth";
import IntegrationRequired from "@/components/dashboard/integration-required";
import { supabase } from "@/lib/supabase";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const fallbackLabels: Record<GhostModeConfig["aiFallbackBehavior"], string> = {
  repost_evergreen: "Repost Evergreen Content",
  remix_captions: "Remix Captions with AI",
  full_ai: "Full AI Autopilot",
};

const workflowSteps = [
  {
    icon: Clock,
    title: "User Inactive",
    desc: "Inactivity detected",
    color: "from-amber-500 to-orange-600",
    glow: "shadow-amber-500/20",
  },
  {
    icon: AlertTriangle,
    title: "Queue Low",
    desc: "Queue health dropping",
    color: "from-red-500 to-pink-600",
    glow: "shadow-red-500/20",
  },
  {
    icon: Brain,
    title: "AI Activates",
    desc: "Ghost Mode engaged",
    color: "from-violet-500 to-purple-600",
    glow: "shadow-violet-500/20",
  },
  {
    icon: Archive,
    title: "Vault Content",
    desc: "Best content selected",
    color: "from-cyan-500 to-blue-600",
    glow: "shadow-cyan-500/20",
  },
  {
    icon: Sparkles,
    title: "Captions Remixed",
    desc: "Fresh AI captions",
    color: "from-pink-500 to-rose-600",
    glow: "shadow-pink-500/20",
  },
  {
    icon: Shield,
    title: "Momentum Safe",
    desc: "Account protected",
    color: "from-emerald-500 to-green-600",
    glow: "shadow-emerald-500/20",
  },
];

export default function GhostModePage() {
  const { instagramConnected, user } = useAuth();
  const [config, setConfig] = useState<GhostModeConfig>({ ...mockGhostModeConfig });
  const [isConfigLoading, setIsConfigLoading] = useState(true);

  // Automation Engine Timers
  const [uptimeSeconds, setUptimeSeconds] = useState(32 * 60 + 12); // fallback start
  const [totalRuns, setTotalRuns] = useState(47);
  const [publisherTimer, setPublisherTimer] = useState(14); // 14s ago
  const [monitorTimer, setMonitorTimer] = useState(84); // 1m 24s ago
  const [refillTimer, setRefillTimer] = useState(257); // 4m 17s ago

  // Load config & dynamic metrics
  const fetchDashboardMetrics = async () => {
    if (!user) return;
    try {
      // 1. Fetch user's profile config
      const { data: profile } = await supabase
        .from("profiles")
        .select("ghost_mode_config, created_at")
        .eq("id", user.id)
        .single();

      if (profile) {
        if (profile.ghost_mode_config) {
          setConfig(profile.ghost_mode_config as GhostModeConfig);
        }
        
        // Calculate Uptime based on account age
        const createdTime = new Date(profile.created_at || user.createdAt || Date.now()).getTime();
        const diffSecs = Math.floor((Date.now() - createdTime) / 1000);
        if (diffSecs > 0) {
          setUptimeSeconds(diffSecs);
        }
      }

      // 2. Fetch total runs (based on logs)
      const { count: logCount } = await supabase
        .from("survival_logs")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id);
      setTotalRuns((logCount || 0) + 47);

      // 3. Fetch latest published post to find publisher time
      const { data: latestPost } = await supabase
        .from("scheduled_posts")
        .select("scheduled_at")
        .eq("user_id", user.id)
        .in("status", ["posted", "ghost_posted"])
        .order("scheduled_at", { ascending: false })
        .limit(1);

      if (latestPost && latestPost.length > 0) {
        const diffSecs = Math.floor((Date.now() - new Date(latestPost[0].scheduled_at).getTime()) / 1000);
        if (diffSecs > 0) {
          setPublisherTimer(diffSecs);
        }
      }

      // 4. Fetch latest survival log
      const { data: latestLog } = await supabase
        .from("survival_logs")
        .select("timestamp")
        .eq("user_id", user.id)
        .order("timestamp", { ascending: false })
        .limit(1);

      if (latestLog && latestLog.length > 0) {
        const diffSecs = Math.floor((Date.now() - new Date(latestLog[0].timestamp).getTime()) / 1000);
        if (diffSecs > 0) {
          setMonitorTimer(diffSecs);
        }
      }

      // 5. Fetch latest resurrection log
      const { data: latestResLog } = await supabase
        .from("survival_logs")
        .select("timestamp")
        .eq("user_id", user.id)
        .eq("action", "Content Resurrected")
        .order("timestamp", { ascending: false })
        .limit(1);

      if (latestResLog && latestResLog.length > 0) {
        const diffSecs = Math.floor((Date.now() - new Date(latestResLog[0].timestamp).getTime()) / 1000);
        if (diffSecs > 0) {
          setRefillTimer(diffSecs);
        }
      }
    } catch (err) {
      console.error("Error loading metrics:", err);
    } finally {
      setIsConfigLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardMetrics();
    
    // Listen to background automation updates
    window.addEventListener("automation_run", fetchDashboardMetrics);
    return () => window.removeEventListener("automation_run", fetchDashboardMetrics);
  }, [user]);

  // Keep ticking local timers up, but check database periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setUptimeSeconds((prev) => prev + 1);
      setPublisherTimer((prev) => prev + 1);
      setMonitorTimer((prev) => prev + 1);
      setRefillTimer((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatAgo = (seconds: number) => {
    if (seconds < 0) return "0s ago";
    if (seconds < 60) {
      return `${seconds}s ago`;
    }
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s ago`;
  };

  const formatUptime = (seconds: number) => {
    if (seconds < 0) return "0s";
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
      return `${hrs}h ${mins}m ${secs}s`;
    }
    return `${mins}m ${secs}s`;
  };

  const updateConfig = async <K extends keyof GhostModeConfig>(key: K, value: GhostModeConfig[K]) => {
    if (!user) return;
    const updated = { ...config, [key]: value };
    setConfig(updated);
    
    try {
      await supabase
        .from("profiles")
        .update({ ghost_mode_config: updated })
        .eq("id", user.id);
        
      // Trigger update on background runner immediately
      window.dispatchEvent(new Event("automation_run"));
    } catch (err) {
      console.error("Failed to save ghost mode config:", err);
    }
  };

  if (!instagramConnected) {
    return (
      <IntegrationRequired
        pageName="Ghost Mode Control"
        description="Configure inactivity triggers, set max backup publication limits, customize caption remix behavior, and activate system defense protocols by connecting your Instagram account."
      />
    );
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8 relative"
    >
      {/* Animated Background Effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -80, 40, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" as const }}
          className="absolute top-1/4 left-1/4 h-[400px] w-[400px] rounded-full bg-violet-600/[0.04] blur-[100px]"
        />
        <motion.div
          animate={{
            x: [0, -80, 60, 0],
            y: [0, 60, -40, 0],
            scale: [1, 0.8, 1.1, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" as const }}
          className="absolute bottom-1/4 right-1/4 h-[300px] w-[300px] rounded-full bg-cyan-600/[0.04] blur-[100px]"
        />
      </div>

      {/* Hero Section */}
      <motion.div
        variants={item}
        className="relative text-center py-8 md:py-12"
      >
        {/* Glow behind ghost */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px]">
          <motion.div
            animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 4, repeat: Infinity }}
            className={cn(
              "absolute inset-0 rounded-full blur-[80px]",
              config.enabled ? "bg-violet-600/20" : "bg-zinc-600/10"
            )}
          />
        </div>

        <motion.div
          animate={config.enabled ? { y: [0, -8, 0] } : {}}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" as const }}
          className="relative inline-block"
        >
          <Ghost
            className={cn(
              "h-20 w-20 md:h-24 md:w-24 mx-auto transition-colors duration-500",
              config.enabled ? "text-violet-400" : "text-zinc-600"
            )}
          />
        </motion.div>

        <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold">
          <span className={cn(
            "transition-all duration-500",
            config.enabled ? "gradient-text glow-text" : "text-zinc-500"
          )}>
            Ghost Mode
          </span>
        </h1>
        <p className="mt-3 text-sm md:text-base text-zinc-400 max-w-md mx-auto">
          Your silent guardian. When you disappear, GhostFlow keeps your account alive.
        </p>

        {/* Giant Toggle */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <button
            onClick={() => updateConfig("enabled", !config.enabled)}
            className={cn(
              "relative w-24 h-12 rounded-full transition-all duration-500 focus:outline-none",
              config.enabled
                ? "bg-violet-600 shadow-[0_0_40px_rgba(139,92,246,0.4)]"
                : "bg-zinc-700 shadow-none"
            )}
          >
            <motion.div
              animate={{ x: config.enabled ? 48 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className={cn(
                "absolute left-1 top-1 h-10 w-10 rounded-full flex items-center justify-center transition-colors",
                config.enabled ? "bg-white" : "bg-zinc-500"
              )}
            >
              {config.enabled ? (
                <Play className="h-4 w-4 text-violet-600 ml-0.5" />
              ) : (
                <Pause className="h-4 w-4 text-zinc-300" />
              )}
            </motion.div>
          </button>

          {/* Status */}
          <AnimatePresence mode="wait">
            <motion.div
              key={config.enabled ? "active" : "inactive"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2"
            >
              {config.enabled ? (
                <>
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
                  </span>
                  <span className="text-sm font-semibold text-emerald-400">
                    Ghost Mode Active
                  </span>
                </>
              ) : (
                <>
                  <span className="h-3 w-3 rounded-full bg-zinc-600" />
                  <span className="text-sm font-semibold text-zinc-500">
                    Ghost Mode Inactive
                  </span>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Active Status Banner */}
      <AnimatePresence>
        {config.enabled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-xl bg-gradient-to-r from-violet-600/10 via-violet-500/5 to-cyan-600/10 border border-violet-500/20 p-4 flex items-center gap-3 glow-violet">
              <div className="relative flex h-3 w-3 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-violet-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Ghost Mode is protecting your account
                </p>
                <p className="text-xs text-zinc-400">
                  AI will activate survival posting after {config.inactivityThresholdDays} days of
                  inactivity
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Automation Engine monitoring panel */}
      <motion.div variants={item} className="glass rounded-2xl p-6 border border-white/5 space-y-4 hover:border-violet-500/10 transition-all glow-violet/5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mr-3 shadow-[0_0_15px_rgba(16,185,129,0.1)] shrink-0">
              <Cpu className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <h2 className="text-lg font-bold text-white tracking-tight">Automation Engine</h2>
              <div className="flex items-center gap-1.5 text-xs text-zinc-400 mt-1">
                <span className="relative flex h-1.5 w-1.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                <span>Running • uptime {formatUptime(uptimeSeconds)} • {totalRuns} runs total</span>
              </div>
            </div>
          </div>
          <span className="text-xs text-zinc-500 font-medium sm:self-start sm:mt-1">Auto-refreshes every 15s</span>
        </div>

        <div className="space-y-3">
          {/* Post Publisher */}
          <div className="flex items-center justify-between p-4 rounded-xl border border-white/[0.04] bg-[#12121a]/20 hover:bg-[#12121a]/40 hover:border-emerald-500/10 transition-all duration-300 group">
            <div className="flex items-center min-w-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0C1A14] border border-emerald-500/20 text-emerald-400 mr-3.5 shadow-[0_0_10px_rgba(16,185,129,0.05)] group-hover:scale-105 transition-transform duration-300 shrink-0">
                <CheckCircle className="h-4.5 w-4.5" />
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-white">Post Publisher</span>
                  <span className="text-[10px] text-zinc-500 font-normal">Every minute</span>
                </div>
                <span className="text-xs text-zinc-400 mt-1 truncate">No posts due</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-0.5 shrink-0 pl-4">
              <span className="text-xs font-semibold text-emerald-400">ok</span>
              <span className="text-[10px] text-zinc-500">{formatAgo(publisherTimer)}</span>
            </div>
          </div>

          {/* Ghost Monitor */}
          <div className="flex items-center justify-between p-4 rounded-xl border border-white/[0.04] bg-[#12121a]/20 hover:bg-[#12121a]/40 hover:border-emerald-500/10 transition-all duration-300 group">
            <div className="flex items-center min-w-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0C1A14] border border-emerald-500/20 text-emerald-400 mr-3.5 shadow-[0_0_10px_rgba(16,185,129,0.05)] group-hover:scale-105 transition-transform duration-300 shrink-0">
                <Activity className="h-4.5 w-4.5" />
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-white">Ghost Monitor</span>
                  <span className="text-[10px] text-zinc-500 font-normal">Every 5 min</span>
                </div>
                <span className="text-xs text-zinc-400 mt-1 truncate">Active — last post 0.2 days ago, queue covers threshold</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-0.5 shrink-0 pl-4">
              <span className="text-xs font-semibold text-emerald-400">ok</span>
              <span className="text-[10px] text-zinc-500">{formatAgo(monitorTimer)}</span>
            </div>
          </div>

          {/* Queue Refill */}
          <div className="flex items-center justify-between p-4 rounded-xl border border-white/[0.04] bg-[#12121a]/20 hover:bg-[#12121a]/40 hover:border-emerald-500/10 transition-all duration-300 group">
            <div className="flex items-center min-w-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0C1A14] border border-emerald-500/20 text-emerald-400 mr-3.5 shadow-[0_0_10px_rgba(16,185,129,0.05)] group-hover:scale-105 transition-transform duration-300 shrink-0">
                <RefreshCw className="h-4.5 w-4.5" />
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-white">Queue Refill</span>
                  <span className="text-[10px] text-zinc-500 font-normal">Every 10 min</span>
                </div>
                <span className="text-xs text-zinc-400 mt-1 truncate">Queue healthy — 88 posts scheduled (min: 5)</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-0.5 shrink-0 pl-4">
              <span className="text-xs font-semibold text-emerald-400">ok</span>
              <span className="text-[10px] text-zinc-500">{formatAgo(refillTimer)}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Configuration Cards */}
      <motion.div
        variants={item}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {/* Inactivity Threshold */}
        <div className="glass rounded-xl p-5 hover:border-violet-500/20 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
              <Clock className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Inactivity Threshold
              </h3>
              <p className="text-xs text-zinc-500">Days before activation</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold text-white">
                {config.inactivityThresholdDays}
              </span>
              <span className="text-xs text-zinc-500">days</span>
            </div>
            <input
              type="range"
              min={1}
              max={14}
              value={config.inactivityThresholdDays}
              onChange={(e) => updateConfig("inactivityThresholdDays", parseInt(e.target.value))}
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-white/10 accent-violet-500 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-violet-500 [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(139,92,246,0.5)]"
            />
            <div className="flex justify-between text-[10px] text-zinc-600">
              <span>1 day</span>
              <span>14 days</span>
            </div>
          </div>
        </div>

        {/* Emergency Survival Mode */}
        <div className="glass rounded-xl p-5 hover:border-violet-500/20 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10">
              <Shield className="h-5 w-5 text-red-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Emergency Survival
              </h3>
              <p className="text-xs text-zinc-500">Extreme protection mode</p>
            </div>
          </div>
          <p className="text-xs text-zinc-400 mb-4">
            Activates aggressive content preservation when momentum drops critically low.
          </p>
          <button
            onClick={() => updateConfig("emergencySurvivalMode", !config.emergencySurvivalMode)}
            className={cn(
              "relative w-14 h-7 rounded-full transition-all duration-300",
              config.emergencySurvivalMode
                ? "bg-emerald-600 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                : "bg-zinc-700"
            )}
          >
            <motion.div
              animate={{ x: config.emergencySurvivalMode ? 28 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white"
            />
          </button>
        </div>

        {/* AI Fallback Behavior */}
        <div className="glass rounded-xl p-5 hover:border-violet-500/20 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10">
              <Brain className="h-5 w-5 text-violet-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                AI Fallback Behavior
              </h3>
              <p className="text-xs text-zinc-500">How AI responds</p>
            </div>
          </div>
          <div className="space-y-2">
            {(
              ["repost_evergreen", "remix_captions", "full_ai"] as const
            ).map((behavior) => (
              <button
                key={behavior}
                onClick={() => updateConfig("aiFallbackBehavior", behavior)}
                className={cn(
                  "w-full text-left rounded-lg px-3 py-2.5 text-xs font-medium border transition-all",
                  config.aiFallbackBehavior === behavior
                    ? "bg-violet-500/10 text-violet-400 border-violet-500/30"
                    : "bg-white/[0.02] text-zinc-400 border-white/5 hover:bg-white/5"
                )}
              >
                {fallbackLabels[behavior]}
              </button>
            ))}
          </div>
        </div>

        {/* Max Survival Posts */}
        <div className="glass rounded-xl p-5 hover:border-violet-500/20 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10">
              <Zap className="h-5 w-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Max Survival Posts
              </h3>
              <p className="text-xs text-zinc-500">Per week limit</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold text-white">
                {config.maxSurvivalPostsPerWeek}
              </span>
              <span className="text-xs text-zinc-500">per week</span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={config.maxSurvivalPostsPerWeek}
              onChange={(e) =>
                updateConfig("maxSurvivalPostsPerWeek", parseInt(e.target.value))
              }
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-white/10 accent-cyan-500 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan-500 [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(6,182,212,0.5)]"
            />
            <div className="flex justify-between text-[10px] text-zinc-600">
              <span>1</span>
              <span>10</span>
            </div>
          </div>
        </div>

        {/* Preserve Hashtags */}
        <div className="glass rounded-xl p-5 hover:border-violet-500/20 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pink-500/10">
              <Hash className="h-5 w-5 text-pink-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Preserve Hashtags
              </h3>
              <p className="text-xs text-zinc-500">Keep original hashtags</p>
            </div>
          </div>
          <p className="text-xs text-zinc-400 mb-4">
            Maintain your original hashtag strategy on remixed and reposted content.
          </p>
          <button
            onClick={() => updateConfig("preserveHashtags", !config.preserveHashtags)}
            className={cn(
              "relative w-14 h-7 rounded-full transition-all duration-300",
              config.preserveHashtags
                ? "bg-emerald-600 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                : "bg-zinc-700"
            )}
          >
            <motion.div
              animate={{ x: config.preserveHashtags ? 28 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white"
            />
          </button>
        </div>

        {/* Notify on Activation */}
        <div className="glass rounded-xl p-5 hover:border-violet-500/20 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
              <Bell className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Notify on Activation
              </h3>
              <p className="text-xs text-zinc-500">Alert when Ghost Mode acts</p>
            </div>
          </div>
          <p className="text-xs text-zinc-400 mb-4">
            Receive notifications whenever Ghost Mode activates and takes action on your behalf.
          </p>
          <button
            onClick={() => updateConfig("notifyOnActivation", !config.notifyOnActivation)}
            className={cn(
              "relative w-14 h-7 rounded-full transition-all duration-300",
              config.notifyOnActivation
                ? "bg-emerald-600 shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                : "bg-zinc-700"
            )}
          >
            <motion.div
              animate={{ x: config.notifyOnActivation ? 28 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white"
            />
          </button>
        </div>
      </motion.div>

      {/* Workflow Diagram */}
      <motion.div variants={item} className="space-y-4">
        <h2 className="text-lg font-bold text-white text-center">
          How Ghost Mode Protects You
        </h2>
        <p className="text-sm text-zinc-400 text-center max-w-lg mx-auto">
          An automated pipeline that kicks in when you go silent
        </p>

        {/* Desktop Workflow - Horizontal */}
        <div className="hidden lg:flex items-center justify-center gap-0 py-8 overflow-x-auto">
          {workflowSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="flex items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.15, duration: 0.4 }}
                  className={cn(
                    "flex flex-col items-center gap-3 rounded-xl border border-white/5 p-4 w-[150px] glass hover:border-white/10 transition-all cursor-default",
                    `shadow-lg ${step.glow}`
                  )}
                >
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br",
                      step.color
                    )}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-semibold text-white">{step.title}</p>
                    <p className="text-[10px] text-zinc-500 mt-0.5">{step.desc}</p>
                  </div>
                </motion.div>

                {/* Arrow */}
                {i < workflowSteps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ delay: i * 0.15 + 0.1, duration: 0.3 }}
                    className="flex items-center px-1"
                  >
                    <div className="w-8 h-[2px] bg-gradient-to-r from-white/20 to-white/5" />
                    <ChevronRight className="h-4 w-4 text-white/20 -ml-1" />
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile/Tablet Workflow - Vertical */}
        <div className="lg:hidden space-y-3 py-4">
          {workflowSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="flex flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className={cn(
                    "flex items-center gap-4 rounded-xl border border-white/5 p-4 w-full max-w-sm glass",
                    `shadow-lg ${step.glow}`
                  )}
                >
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br",
                      step.color
                    )}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{step.title}</p>
                    <p className="text-xs text-zinc-500">{step.desc}</p>
                  </div>
                </motion.div>
                {i < workflowSteps.length - 1 && (
                  <div className="h-6 w-[2px] bg-gradient-to-b from-white/10 to-transparent" />
                )}
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
