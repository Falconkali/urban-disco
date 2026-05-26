"use client";

import { motion } from "framer-motion";
import {
  Activity,
  TrendingUp,
  Zap,
  Shield,
  Calendar,
  Clock,
  Instagram,
  Sparkles,
  Bell,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  Link2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import IntegrationRequired from "@/components/dashboard/integration-required";
import {
  mockMomentum,
  mockInstagram,
  mockScheduledPosts,
  mockNotifications,
  mockAISuggestions,
  mockUser,
} from "@/lib/mock-data";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

function CircularProgress({
  value,
  size = 80,
  strokeWidth = 6,
  color = "#8b5cf6",
}: {
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth={strokeWidth}
      />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.5, ease: "easeOut" as const }}
      />
    </svg>
  );
}

export default function DashboardPage() {
  const { instagramConnected, instagramHandle } = useAuth();

  if (!instagramConnected) {
    return (
      <IntegrationRequired
        pageName="Dashboard Home"
        description="Verify analytics, schedule upcoming updates, monitor consistency scores, and check algorithm momentum alerts by linking your Instagram account."
      />
    );
  }

  const riskColors = {
    low: "text-emerald-400",
    medium: "text-amber-400",
    high: "text-orange-400",
    critical: "text-red-400",
  };

  const riskBg = {
    low: "bg-emerald-500/10",
    medium: "bg-amber-500/10",
    high: "bg-orange-500/10",
    critical: "bg-red-500/10",
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Welcome */}
      <motion.div variants={item}>
        <h1 className="text-2xl md:text-3xl font-bold text-white">
          Welcome back,{" "}
          <span className="gradient-text">{mockUser.name.split(" ")[0]}</span>
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Here&apos;s how your Instagram is doing today.
        </p>
      </motion.div>

      {/* Stat Cards */}
      <motion.div
        variants={item}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {/* Momentum Score */}
        <div className="glass rounded-xl p-5 hover:border-violet-500/20 transition-colors group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                Momentum
              </p>
              <p className="mt-1 text-3xl font-bold text-white">
                {mockMomentum.momentumStability}
              </p>
              <p className="mt-0.5 text-xs text-emerald-400 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +3 this week
              </p>
            </div>
            <div className="relative">
              <CircularProgress value={mockMomentum.momentumStability} />
              <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-violet-400">
                {mockMomentum.momentumStability}
              </span>
            </div>
          </div>
        </div>

        {/* Queue Health */}
        <div className="glass rounded-xl p-5 hover:border-cyan-500/20 transition-colors group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                Queue Health
              </p>
              <p className="mt-1 text-3xl font-bold text-white">
                {mockMomentum.queueHealth}%
              </p>
              <p className="mt-0.5 text-xs text-zinc-400">
                {mockMomentum.queueLifespanDays} days remaining
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
              <Shield className="h-6 w-6" />
            </div>
          </div>
          <div className="mt-3 h-1.5 w-full rounded-full bg-white/5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${mockMomentum.queueHealth}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-500"
            />
          </div>
        </div>

        {/* Streak Days */}
        <div className="glass rounded-xl p-5 hover:border-amber-500/20 transition-colors group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                Streak
              </p>
              <p className="mt-1 text-3xl font-bold text-white">
                {mockMomentum.streakDays}
              </p>
              <p className="mt-0.5 text-xs text-amber-400 flex items-center gap-1">
                <Zap className="h-3 w-3" />
                days consistent
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
              <Zap className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Inactivity Risk */}
        <div className="glass rounded-xl p-5 hover:border-emerald-500/20 transition-colors group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
                Inactivity Risk
              </p>
              <p
                className={cn(
                  "mt-1 text-3xl font-bold capitalize",
                  riskColors[mockMomentum.inactivityRisk]
                )}
              >
                {mockMomentum.inactivityRisk}
              </p>
              <p className="mt-0.5 text-xs text-zinc-400">
                {mockMomentum.postsThisWeek} posts this week
              </p>
            </div>
            <div
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-xl",
                riskBg[mockMomentum.inactivityRisk],
                riskColors[mockMomentum.inactivityRisk]
              )}
            >
              <Activity className="h-6 w-6" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Instagram Connected Card */}
          <motion.div variants={item} className="glass rounded-xl p-5">
            {instagramConnected ? (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Instagram className="h-4 w-4 text-pink-400" />
                    Connected Instagram
                  </h2>
                  <span className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Connected
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 via-red-500 to-amber-500 text-xl font-bold text-white">
                    {(instagramHandle || "@alexcreates").charAt(1).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <p className="text-lg font-semibold text-white">{instagramHandle || "@alexcreates"}</p>
                    <div className="mt-1 flex gap-4 text-sm text-zinc-400">
                      <span>
                        <strong className="text-white">{(mockInstagram.followers / 1000).toFixed(1)}K</strong>{" "}
                        followers
                      </span>
                      <span>
                        <strong className="text-white">{mockInstagram.following.toLocaleString()}</strong>{" "}
                        following
                      </span>
                      <span>
                        <strong className="text-white">{mockInstagram.postsCount}</strong> posts
                      </span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-500/10 text-zinc-400 mb-3 border border-zinc-500/20">
                  <Link2 className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-white">Instagram Disconnected</h3>
                <p className="text-xs text-zinc-500 mt-1 max-w-sm">
                  Integrate your account to configure automated survival posting and track content health.
                </p>
                <Link
                  href="/settings"
                  className="mt-4 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors"
                >
                  Link Account
                </Link>
              </div>
            )}
          </motion.div>

          {/* Next Scheduled Posts */}
          <motion.div variants={item} className="glass rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                <Calendar className="h-4 w-4 text-violet-400" />
                Next Scheduled Posts
              </h2>
              <button className="text-xs text-violet-400 hover:text-violet-300 transition-colors flex items-center gap-1">
                View all <ChevronRight className="h-3 w-3" />
              </button>
            </div>
            <div className="space-y-3">
              {mockScheduledPosts.slice(0, 4).map((post) => (
                <div
                  key={post.id}
                  className="flex items-center gap-3 rounded-lg p-3 bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
                >
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-violet-600/30 to-cyan-600/30 flex items-center justify-center shrink-0">
                    <Calendar className="h-4 w-4 text-violet-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white truncate">{post.caption}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-zinc-500 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(post.scheduledAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </span>
                      <span
                        className={cn(
                          "text-[10px] font-medium px-1.5 py-0.5 rounded-full uppercase",
                          post.status === "scheduled" && "bg-blue-500/10 text-blue-400",
                          post.status === "posted" && "bg-emerald-500/10 text-emerald-400",
                          post.status === "failed" && "bg-red-500/10 text-red-400",
                          post.status === "ghost_posted" && "bg-violet-500/10 text-violet-400"
                        )}
                      >
                        {post.type}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* AI Recommendations */}
          <motion.div variants={item} className="glass rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-400" />
                AI Recommendations
              </h2>
            </div>
            <div className="space-y-3">
              {mockAISuggestions.slice(0, 3).map((suggestion) => (
                <div
                  key={suggestion.id}
                  className="rounded-lg p-3 bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 transition-all hover:border-violet-500/20"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={cn(
                        "text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase",
                        suggestion.type === "resurrect" && "bg-cyan-500/10 text-cyan-400",
                        suggestion.type === "remix" && "bg-violet-500/10 text-violet-400",
                        suggestion.type === "repost" && "bg-emerald-500/10 text-emerald-400",
                        suggestion.type === "new_content" && "bg-amber-500/10 text-amber-400"
                      )}
                    >
                      {suggestion.type.replace("_", " ")}
                    </span>
                    <span className="text-xs text-zinc-500">{suggestion.confidence}% match</span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-white">{suggestion.title}</p>
                  <p className="mt-1 text-xs text-zinc-400 line-clamp-2">
                    {suggestion.description}
                  </p>
                  <button className="mt-2 text-xs text-violet-400 hover:text-violet-300 transition-colors">
                    Apply suggestion →
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Notifications */}
          <motion.div variants={item} className="glass rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                <Bell className="h-4 w-4 text-amber-400" />
                Recent Notifications
              </h2>
            </div>
            <div className="space-y-3">
              {mockNotifications.map((notif) => (
                <div
                  key={notif.id}
                  className="flex items-start gap-3 rounded-lg p-3 bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
                >
                  <div className="mt-0.5 shrink-0">
                    {notif.type === "success" ? (
                      <CheckCircle className="h-4 w-4 text-emerald-400" />
                    ) : notif.type === "warning" ? (
                      <AlertTriangle className="h-4 w-4 text-amber-400" />
                    ) : (
                      <Bell className="h-4 w-4 text-blue-400" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white">{notif.title}</p>
                    <p className="mt-0.5 text-xs text-zinc-400 line-clamp-2">{notif.message}</p>
                  </div>
                  {!notif.read && (
                    <div className="h-2 w-2 shrink-0 rounded-full bg-violet-500 mt-1" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
