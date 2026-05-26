"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Instagram,
  Upload,
  Ghost,
  ArrowRight,
  ArrowLeft,
  Check,
  Loader2,
  Lock,
} from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLinking, setIsLinking] = useState(false);
  const [igLinked, setIgLinked] = useState(false);
  const [hasUploaded, setHasUploaded] = useState(false);
  const [ghostModeEnabled, setGhostModeEnabled] = useState(true);

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      router.push("/dashboard");
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleLinkIG = () => {
    setIsLinking(true);
    setTimeout(() => {
      setIsLinking(false);
      setIgLinked(true);
    }, 1800);
  };

  const handleUploadSim = () => {
    setHasUploaded(true);
  };

  return (
    <div className="min-h-screen bg-background dot-grid flex items-center justify-center p-4">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 h-[300px] w-[300px] rounded-full bg-violet-600/10 blur-[80px] animate-glow-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 h-[300px] w-[300px] rounded-full bg-cyan-600/10 blur-[80px] animate-glow-pulse pointer-events-none" />

      <div className="w-full max-w-xl">
        {/* Step Indicators */}
        <div className="mb-8 flex items-center justify-between px-4">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
                  step >= s
                    ? "bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]"
                    : "bg-white/5 text-zinc-500 border border-white/5"
                }`}
              >
                {step > s ? <Check className="h-4 w-4" /> : s}
              </div>
              {s < 4 && (
                <div
                  className={`h-0.5 w-12 sm:w-20 mx-2 transition-all duration-300 ${
                    step > s ? "bg-violet-500" : "bg-white/5"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Content Box */}
        <div className="glass rounded-3xl p-6 md:p-8 glow-violet border border-white/5">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600/10 text-violet-400 mb-2">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    Welcome to GhostFlow
                  </h2>
                  <p className="text-xs text-zinc-400 max-w-md mx-auto">
                    Let's set up your automated creator survival system so your account never loses momentum.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">
                      What is your primary content niche?
                    </label>
                    <select className="w-full rounded-xl border border-white/5 bg-white/5 py-2.5 px-3.5 text-sm text-white outline-none focus:border-violet-500/50">
                      <option>Education / Tech</option>
                      <option>Lifestyle / Vlog</option>
                      <option>Fitness / Wellness</option>
                      <option>Meme / Entertainment</option>
                      <option>Business / Finance</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">
                      How often do you usually post reels/posts?
                    </label>
                    <select className="w-full rounded-xl border border-white/5 bg-white/5 py-2.5 px-3.5 text-sm text-white outline-none focus:border-violet-500/50">
                      <option>Once a day</option>
                      <option>3-4 times a week</option>
                      <option>Once a week</option>
                      <option>Irregularly</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500 transition-all hover:shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                  >
                    Get Started <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-pink-600/10 text-pink-400 mb-2">
                    <Instagram className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    Connect Instagram
                  </h2>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    Link your professional/creator account to allow automated updates and tracking.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/5 bg-white/5 p-6 flex flex-col items-center justify-center text-center gap-4">
                  {igLinked ? (
                    <>
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <Check className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white">Instagram Linked!</h4>
                        <p className="text-xs text-zinc-500">@alexcreates verified successfully.</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <Instagram className="h-10 w-10 text-zinc-600" />
                      <div>
                        <h4 className="text-sm font-semibold text-white">Simulate Integration</h4>
                        <p className="text-xs text-zinc-500 max-w-xs">
                          Click below to execute the OAuth handshake workflow.
                        </p>
                      </div>
                      <button
                        onClick={handleLinkIG}
                        disabled={isLinking}
                        className="flex items-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 px-4 py-2 text-xs font-semibold text-white transition-all"
                      >
                        {isLinking ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            Establishing link...
                          </>
                        ) : (
                          "Link Instagram API"
                        )}
                      </button>
                    </>
                  )}
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs font-semibold text-zinc-400 transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={!igLinked}
                    className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500 transition-all hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] disabled:opacity-50"
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-600/10 text-cyan-400 mb-2">
                    <Upload className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    Prime Your Vault
                  </h2>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    Upload initial reels or posts. AI auto-tags content to remix later.
                  </p>
                </div>

                <div
                  onClick={handleUploadSim}
                  className="rounded-2xl border-2 border-dashed border-white/5 hover:border-violet-500/35 transition-all bg-white/5 p-8 flex flex-col items-center justify-center text-center gap-3 cursor-pointer"
                >
                  <Upload className="h-8 w-8 text-zinc-500" />
                  {hasUploaded ? (
                    <div>
                      <h4 className="text-sm font-semibold text-white">4 Files Uploaded Successfully!</h4>
                      <p className="text-xs text-emerald-400">AI auto-tags applied: meme, evergreen, motivational</p>
                    </div>
                  ) : (
                    <div>
                      <h4 className="text-sm font-semibold text-white">Click or drag files to upload</h4>
                      <p className="text-xs text-zinc-500">MP4, PNG, JPG, or PDF caption sheets.</p>
                    </div>
                  )}
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs font-semibold text-zinc-400 transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={!hasUploaded}
                    className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500 transition-all hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] disabled:opacity-50"
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600/10 text-emerald-400 mb-2 animate-float">
                    <Ghost className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    Configure Ghost Mode
                  </h2>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    Establish settings for automated content output.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-2xl bg-white/5 border border-white/5 p-4">
                    <div>
                      <h4 className="text-sm font-semibold text-white">Enable Ghost Mode</h4>
                      <p className="text-xs text-zinc-400">Autopilot will activate immediately when queue runs low.</p>
                    </div>
                    <label className="relative inline-flex cursor-pointer items-center">
                      <input
                        type="checkbox"
                        checked={ghostModeEnabled}
                        onChange={() => setGhostModeEnabled(!ghostModeEnabled)}
                        className="peer sr-only"
                      />
                      <div className="peer h-5 w-9 rounded-full bg-white/5 border border-white/10 after:absolute after:top-[2px] after:left-[2px] after:h-4 after:w-4 after:rounded-full after:bg-zinc-400 after:transition-all after:content-[''] peer-checked:bg-violet-600 peer-checked:after:translate-x-full peer-checked:after:bg-white peer-focus:outline-none" />
                    </label>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-400">
                      Inactivity Trigger Threshold
                    </label>
                    <select className="w-full rounded-xl border border-white/5 bg-white/5 py-2.5 px-3.5 text-sm text-white outline-none focus:border-violet-500/50">
                      <option>Activate after 3 days of silence (Recommended)</option>
                      <option>Activate after 5 days of silence</option>
                      <option>Activate after 7 days of silence</option>
                      <option>Emergency Survival (instant takeover)</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <button
                    onClick={handleBack}
                    className="flex items-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs font-semibold text-zinc-400 transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold text-white hover:opacity-90 transition-all hover:shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                  >
                    Activate Platform <Sparkles className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
