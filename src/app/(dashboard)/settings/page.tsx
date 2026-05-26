"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User as UserIcon,
  Instagram,
  Bell,
  Brain,
  CreditCard,
  Check,
  Shield,
  Loader2,
  Lock,
  Globe,
  Settings,
  Mail,
  Smartphone,
  Sparkles,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/lib/supabase";
import type { GhostModeConfig } from "@/types";

export default function SettingsPage() {
  const { instagramConnected, instagramHandle, connectInstagram, disconnectInstagram, updateProfile, user } = useAuth();

  const [activeTab, setActiveTab] = useState<
    "profile" | "instagram" | "notifications" | "ai" | "billing"
  >("profile");

  const [saving, setSaving] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inactivityThreshold: 3,
    emergencySurvival: true,
    aiModel: "remix_captions",
    maxPosts: 5,
  });

  const [customHandle, setCustomHandle] = useState("");

  // Load user data & configurations
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.name || "",
        email: user.email || "",
      }));
      
      const loadDBConfig = async () => {
        try {
          const { data, error } = await supabase
            .from("profiles")
            .select("ghost_mode_config")
            .eq("id", user.id)
            .single();
            
          if (data && data.ghost_mode_config) {
            const config = data.ghost_mode_config as GhostModeConfig;
            setFormData((prev) => ({
              ...prev,
              inactivityThreshold: config.inactivityThresholdDays ?? 3,
              emergencySurvival: config.emergencySurvivalMode ?? true,
              aiModel: config.aiFallbackBehavior ?? "remix_captions",
              maxPosts: config.maxSurvivalPostsPerWeek ?? 5,
            }));
          }
        } catch (err) {
          console.error("Failed to load settings configuration:", err);
        }
      };
      loadDBConfig();
    }
  }, [user?.id]);

  // Handle Profile Details Save
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setErrorMessage(null);
    try {
      await updateProfile(formData.name, formData.email);
      setSuccessMessage("Profile details updated successfully!");
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err: any) {
      console.error("Error saving profile details:", err);
      setErrorMessage(err.message || "Failed to save profile details.");
      setTimeout(() => setErrorMessage(null), 4000);
    } finally {
      setSaving(false);
    }
  };

  // Handle AI Survival Config Save
  const handleSaveAIConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    try {
      // Fetch latest config to keep enablement state intact
      const { data: profile } = await supabase
        .from("profiles")
        .select("ghost_mode_config")
        .eq("id", user.id)
        .single();
      
      const prevConfig = profile?.ghost_mode_config || { enabled: true };

      const updatedConfig: GhostModeConfig = {
        enabled: prevConfig.enabled ?? true,
        inactivityThresholdDays: formData.inactivityThreshold,
        emergencySurvivalMode: formData.emergencySurvival,
        aiFallbackBehavior: formData.aiModel as any,
        maxSurvivalPostsPerWeek: formData.maxPosts,
        preserveHashtags: true,
        notifyOnActivation: true,
      };

      const { error } = await supabase
        .from("profiles")
        .update({ ghost_mode_config: updatedConfig })
        .eq("id", user.id);

      if (error) {
        console.error("Error saving AI config:", error);
      } else {
        setSuccessMessage("AI configuration saved successfully!");
        setTimeout(() => setSuccessMessage(null), 3000);
        // Refresh timers in background
        window.dispatchEvent(new Event("automation_run"));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  // Handle Instagram Link Toggle
  const toggleInstagram = async () => {
    setErrorMessage(null);
    if (instagramConnected) {
      setConnecting(true);
      try {
        await disconnectInstagram();
        setCustomHandle("");
        setSuccessMessage("Instagram account disconnected successfully!");
        setTimeout(() => setSuccessMessage(null), 3000);
      } catch (err: any) {
        console.error(err);
        setErrorMessage(err.message || "Failed to disconnect Instagram.");
        setTimeout(() => setErrorMessage(null), 4000);
      } finally {
        setConnecting(false);
      }
    } else {
      const handleToConnect = customHandle.trim() || "@alexcreates";
      const formattedHandle = handleToConnect.startsWith("@") ? handleToConnect : `@${handleToConnect}`;
      
      setConnecting(true);
      try {
        await connectInstagram(formattedHandle);
        setSuccessMessage("Instagram account connected successfully!");
        setTimeout(() => setSuccessMessage(null), 3000);
      } catch (err: any) {
        console.error(err);
        setErrorMessage(err.message || "Failed to connect Instagram.");
        setTimeout(() => setErrorMessage(null), 4000);
      } finally {
        setConnecting(false);
      }
    }
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: UserIcon },
    { id: "instagram", label: "Instagram Link", icon: Instagram },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "ai", label: "AI Survival", icon: Brain },
    { id: "billing", label: "Plan & Billing", icon: CreditCard },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Settings
          </h1>
          <p className="text-sm text-zinc-400">
            Manage your account credentials, platform links, integrations, and AI presets.
          </p>
        </div>
      </div>

      {/* Success Notification Alert */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-emerald-400 text-sm font-semibold flex items-center gap-2"
          >
            <CheckCircle className="h-5 w-5" />
            {successMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Notification Alert */}
      <AnimatePresence>
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-400 text-sm font-semibold flex items-center gap-2"
          >
            <AlertTriangle className="h-5 w-5" />
            {errorMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-6 md:grid-cols-4">
        {/* Navigation Sidebar */}
        <div className="flex flex-col gap-1 md:col-span-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-violet-600/20 text-white border border-violet-500/10 shadow-[0_0_15px_rgba(139,92,246,0.15)] font-semibold"
                  : "text-zinc-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <tab.icon className={`h-4.5 w-4.5 ${activeTab === tab.id ? "text-violet-400" : "text-zinc-500"}`} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Box */}
        <div className="md:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="glass rounded-2xl p-6 glow-violet border border-white/5"
            >
              {/* PROFILE TAB */}
              {activeTab === "profile" && (
                <form onSubmit={handleSaveProfile} className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Profile Details</h3>
                    <p className="text-xs text-zinc-400">Update your avatar, user handle, and email destination.</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 text-2xl font-bold text-white shadow-lg uppercase select-none">
                      {formData.name ? formData.name.charAt(0) : "U"}
                    </div>
                    <div>
                      <button type="button" className="rounded-lg bg-white/5 border border-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer">
                        Change Avatar
                      </button>
                      <p className="text-[10px] text-zinc-500 mt-1">JPG, PNG, up to 2MB.</p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-400">Full Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-lg border border-white/5 bg-white/5 py-2 px-3.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-violet-500/50 focus:bg-white/[0.07] transition-all"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-zinc-400">Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-lg border border-white/5 bg-white/5 py-2 px-3.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-violet-500/50 focus:bg-white/[0.07] transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-4 flex justify-end">
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-violet-500 hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] disabled:opacity-50 cursor-pointer"
                    >
                      {saving ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        "Save Details"
                      )}
                    </button>
                  </div>
                </form>
              )}

              {/* INSTAGRAM TAB */}
              {activeTab === "instagram" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Instagram Integration</h3>
                    <p className="text-xs text-zinc-400">Configure connection to your Instagram Professional/Creator account.</p>
                  </div>

                  <div className="rounded-xl border border-white/5 bg-white/5 p-5 flex flex-col gap-5">
                    <div className="flex items-start sm:items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-600/10 text-pink-400 border border-pink-500/10 shrink-0">
                        <Instagram className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white">
                          {instagramConnected ? (instagramHandle || "@your_account") : "Instagram API Link"}
                        </h4>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {instagramConnected ? "Sync active. Content Vault & Scheduler are connected to database." : "Connect to auto-publish assets and sync metrics."}
                        </p>
                      </div>
                    </div>

                    {!instagramConnected && (
                      <div className="space-y-2 max-w-sm">
                        <label className="text-xs font-semibold text-zinc-400">Instagram Handle</label>
                        <input
                          type="text"
                          placeholder="e.g. @creatorspace"
                          value={customHandle}
                          onChange={(e) => setCustomHandle(e.target.value)}
                          className="w-full rounded-lg border border-white/5 bg-white/5 py-2 px-3 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-violet-500/50"
                        />
                      </div>
                    )}

                    <div className="flex justify-start">
                      <button
                        onClick={toggleInstagram}
                        disabled={connecting}
                        className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                          instagramConnected
                            ? "bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/10"
                            : "bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white shadow-lg shadow-violet-500/10"
                        }`}
                      >
                        {connecting ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            Establishing link...
                          </>
                        ) : instagramConnected ? (
                          "Disconnect Link"
                        ) : (
                          "Link Instagram Account"
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/5 bg-white/5 p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
                        <Shield className="h-4 w-4 text-violet-400" />
                        API Permissions Granted
                      </div>
                      <ul className="text-xs text-zinc-400 space-y-1.5 list-disc pl-4 mt-2 leading-relaxed">
                        <li>Read account metrics & media insight logs</li>
                        <li>Publish reels, carousels, single-image posts</li>
                        <li>Create & read comments on published media</li>
                        <li>Fetch account list & username updates</li>
                      </ul>
                    </div>

                    <div className="rounded-xl border border-white/5 bg-white/5 p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
                        <Globe className="h-4 w-4 text-cyan-400" />
                        Upcoming APIs
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed mt-2">
                        Facebook Graph integration and direct Threads support are planned for Q3. Keep notifications active to authorize new scopes immediately.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* NOTIFICATIONS TAB */}
              {activeTab === "notifications" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Alert Preferences</h3>
                    <p className="text-xs text-zinc-400">Configure how and when GhostFlow reaches you.</p>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        title: "Queue Starvation Alerts",
                        desc: "Ping when scheduled posts run below 3 days of content.",
                        icon: Mail,
                      },
                      {
                        title: "Ghost Mode Activation Notifications",
                        desc: "Send high-priority alerts via SMS/Email as soon as Ghost Mode triggers.",
                        icon: Smartphone,
                      },
                      {
                        title: "Weekly Momentum Report",
                        desc: "Receive automated analysis of reach fluctuations and AI resurrections.",
                        icon: Globe,
                      },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0 last:pb-0">
                        <div className="flex gap-3">
                          <item.icon className="h-5 w-5 text-zinc-500 mt-0.5" />
                          <div>
                            <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                            <p className="text-xs text-zinc-400 mt-0.5">{item.desc}</p>
                          </div>
                        </div>
                        <label className="relative inline-flex cursor-pointer items-center">
                          <input type="checkbox" defaultChecked className="peer sr-only" />
                          <div className="peer h-5 w-9 rounded-full bg-white/5 border border-white/10 after:absolute after:top-[2px] after:left-[2px] after:h-4 after:w-4 after:rounded-full after:bg-zinc-400 after:transition-all after:content-[''] peer-checked:bg-violet-600 peer-checked:after:translate-x-full peer-checked:after:bg-white peer-focus:outline-none" />
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* AI SURVIVAL TAB */}
              {activeTab === "ai" && (
                <form onSubmit={handleSaveAIConfig} className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white">AI Engine Configuration</h3>
                    <p className="text-xs text-zinc-400">Customize the fallback strategy when queue empties.</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5">
                        <Sparkles className="h-4 w-4 text-violet-400" />
                        Autopilot Fallback Behavior
                      </label>
                      <select
                        value={formData.aiModel}
                        onChange={(e) => setFormData({ ...formData, aiModel: e.target.value })}
                        className="w-full rounded-lg border border-white/5 bg-[#12121a] py-2.5 px-3.5 text-sm text-white outline-none focus:border-violet-500/50 cursor-pointer"
                      >
                        <option value="repost_evergreen">Repost Evergreen (No Modification)</option>
                        <option value="remix_captions">AI Caption Remix (Rewrite old posts)</option>
                        <option value="full_ai">Full Autopilot (Generate context from tags)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-semibold text-zinc-400">
                        <span>Inactivity Threshold</span>
                        <span className="text-violet-400 font-bold">{formData.inactivityThreshold} Days</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="14"
                        value={formData.inactivityThreshold}
                        onChange={(e) => setFormData({ ...formData, inactivityThreshold: parseInt(e.target.value) })}
                        className="w-full h-1.5 rounded-lg bg-white/5 accent-violet-600 cursor-pointer"
                      />
                      <p className="text-[10px] text-zinc-500">Wait length after last post before Ghost Mode takes over.</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-semibold text-zinc-400">
                        <span>Max Survival Posts per Week</span>
                        <span className="text-violet-400 font-bold">{formData.maxPosts} Posts</span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={formData.maxPosts}
                        onChange={(e) => setFormData({ ...formData, maxPosts: parseInt(e.target.value) })}
                        className="w-full h-1.5 rounded-lg bg-white/5 accent-violet-600 cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-4 flex justify-end">
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-violet-500 transition-colors cursor-pointer"
                    >
                      {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Save Configuration"}
                    </button>
                  </div>
                </form>
              )}

              {/* BILLING TAB */}
              {activeTab === "billing" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Plan Overview</h3>
                    <p className="text-xs text-zinc-400">Verify details about subscription states and monthly limits.</p>
                  </div>

                  <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span className="inline-block rounded-full bg-violet-600/20 px-2 py-0.5 text-[10px] font-semibold text-violet-400 uppercase">
                        Current Plan
                      </span>
                      <h4 className="text-lg font-bold text-white mt-1">Creator Pro</h4>
                      <p className="text-xs text-zinc-400">$29/month, renewing Dec 25, 2026</p>
                    </div>
                    <button className="rounded-lg bg-white/5 border border-white/5 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-all cursor-pointer">
                      Upgrade to Survival AI
                    </button>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-white">Payment History</h4>
                    <div className="rounded-xl border border-white/5 bg-white/5 divide-y divide-white/5">
                      {[
                        { date: "Nov 25, 2026", amount: "$29.00", status: "Paid" },
                        { date: "Oct 25, 2026", amount: "$29.00", status: "Paid" },
                        { date: "Sep 25, 2026", amount: "$29.00", status: "Paid" },
                      ].map((invoice, idx) => (
                        <div key={idx} className="flex items-center justify-between px-4 py-3 text-xs">
                          <span className="font-medium text-zinc-400">{invoice.date}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-zinc-500">{invoice.amount}</span>
                            <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                              <Check className="h-3 w-3" />
                              {invoice.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
