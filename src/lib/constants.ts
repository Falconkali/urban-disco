import type { PricingPlan, Testimonial } from "@/types";

export const APP_NAME = "GhostFlow";
export const APP_TAGLINE = "Never Disappear From The Algorithm Again.";
export const APP_DESCRIPTION =
  "GhostFlow keeps your Instagram active automatically — even when life gets busy.";

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#comparison" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
] as const;

export const DASHBOARD_NAV = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Vault", href: "/vault", icon: "Archive" },
  { label: "Scheduler", href: "/scheduler", icon: "Calendar" },
  { label: "Ghost Mode", href: "/ghost-mode", icon: "Ghost" },
  { label: "AI Survival", href: "/ai-survival", icon: "Brain" },
  { label: "Analytics", href: "/analytics", icon: "BarChart3" },
  { label: "Settings", href: "/settings", icon: "Settings" },
] as const;

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter",
    slug: "starter",
    price: 9,
    period: "month",
    description: "Perfect for getting started with consistent posting.",
    features: [
      "Basic scheduling",
      "1 Instagram account",
      "50 vault items",
      "Basic queue management",
      "7-day analytics",
      "Email support",
    ],
    highlighted: false,
    cta: "Start Free Trial",
  },
  {
    name: "Creator Pro",
    slug: "creator_pro",
    price: 29,
    period: "month",
    description: "For serious creators who never want to miss a beat.",
    features: [
      "Ghost Mode enabled",
      "AI caption remix",
      "Unlimited vault",
      "Survival queue",
      "3 Instagram accounts",
      "30-day analytics",
      "Inactivity detection",
      "Priority support",
    ],
    highlighted: true,
    cta: "Start Free Trial",
  },
  {
    name: "Survival AI",
    slug: "survival_ai",
    price: 79,
    period: "month",
    description: "Full autopilot. Your account never sleeps.",
    features: [
      "Full AI autopilot",
      "Momentum analytics",
      "AI resurrection engine",
      "Advanced AI continuity",
      "10 Instagram accounts",
      "90-day analytics",
      "Custom AI training",
      "Emergency survival mode",
      "Dedicated account manager",
      "API access",
    ],
    highlighted: false,
    cta: "Start Free Trial",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Priya Sharma",
    handle: "@priyacreates",
    avatarUrl: "",
    content:
      "I took a 3-week break during exams and came back to find GhostFlow had kept my account alive. My engagement actually GREW. This is insane.",
    role: "Content Creator · 120K Followers",
    rating: 5,
  },
  {
    id: "2",
    name: "Marcus Chen",
    handle: "@marcusvisuals",
    avatarUrl: "",
    content:
      "I used to spend hours every Sunday refilling my Buffer queue. GhostFlow's survival system means I never have to worry about my queue dying again.",
    role: "Visual Artist · 85K Followers",
    rating: 5,
  },
  {
    id: "3",
    name: "Sarah Williams",
    handle: "@sarahfitlife",
    avatarUrl: "",
    content:
      "Ghost Mode literally saved my account when I was in the hospital for 2 weeks. The AI remixed my old captions and nobody could tell I wasn't posting manually.",
    role: "Fitness Creator · 200K Followers",
    rating: 5,
  },
  {
    id: "4",
    name: "Alex Rivera",
    handle: "@alexdaily",
    avatarUrl: "",
    content:
      "The momentum dashboard alone is worth the subscription. I can see exactly when my consistency is slipping before it becomes a problem.",
    role: "Lifestyle Blogger · 50K Followers",
    rating: 5,
  },
  {
    id: "5",
    name: "Jordan Okafor",
    handle: "@jordanmotivates",
    avatarUrl: "",
    content:
      "Switched from Hootsuite to GhostFlow 6 months ago. The difference? My growth never stops, even when I do. The AI continuity system is next-level.",
    role: "Motivational Speaker · 300K Followers",
    rating: 5,
  },
  {
    id: "6",
    name: "Emma Zhang",
    handle: "@emmaeats",
    avatarUrl: "",
    content:
      "As a food blogger who travels constantly, GhostFlow is a lifesaver. It pulls from my vault and keeps my feed fresh even when I'm off the grid.",
    role: "Food Blogger · 150K Followers",
    rating: 5,
  },
];

export const COMING_SOON_PLATFORMS = [
  {
    name: "YouTube",
    icon: "Youtube",
    color: "from-red-500 to-red-700",
    description: "Automate your YouTube Shorts and video schedule.",
  },
  {
    name: "TikTok",
    icon: "Music",
    color: "from-pink-500 to-violet-600",
    description: "Keep your TikTok presence alive automatically.",
  },
  {
    name: "X / Twitter",
    icon: "Twitter",
    color: "from-blue-400 to-blue-600",
    description: "Never let your Twitter thread momentum die.",
  },
  {
    name: "Threads",
    icon: "AtSign",
    color: "from-gray-400 to-gray-600",
    description: "Stay consistent on Meta's text-based platform.",
  },
] as const;

export const FEATURES = [
  {
    id: "ghost-mode",
    title: "Ghost Mode",
    subtitle: "Your Silent Guardian",
    description:
      "When you disappear, GhostFlow doesn't. Ghost Mode detects inactivity and automatically keeps your account alive with intelligent vault-based posting.",
    icon: "Ghost",
    gradient: "from-violet-600 to-purple-800",
  },
  {
    id: "content-vault",
    title: "Content Vault",
    subtitle: "Your Creative Arsenal",
    description:
      "Upload reels, photos, carousels, and captions. AI organizes everything intelligently with auto-tagging for instant retrieval when survival mode kicks in.",
    icon: "Archive",
    gradient: "from-cyan-500 to-blue-700",
  },
  {
    id: "inactivity-detection",
    title: "Inactivity Detection Engine",
    subtitle: "Always Watching. Never Judging.",
    description:
      "Our AI monitors your posting patterns and detects when you're going dark. It flags low queue risk and disappearing momentum before it's too late.",
    icon: "Radar",
    gradient: "from-amber-500 to-orange-700",
  },
  {
    id: "ai-caption-remix",
    title: "AI Caption Remix",
    subtitle: "Fresh Words. Same Soul.",
    description:
      "AI rewrites your old captions to feel brand new. Same tone, same vibe, completely fresh delivery. Your audience never knows the difference.",
    icon: "Sparkles",
    gradient: "from-pink-500 to-rose-700",
  },
  {
    id: "survival-queue",
    title: "Survival Queue",
    subtitle: "The Queue That Never Dies",
    description:
      "When your normal queue runs empty, the Survival Queue kicks in. It reposts evergreen content, creates continuity posts, and preserves your consistency.",
    icon: "Shield",
    gradient: "from-emerald-500 to-green-700",
  },
  {
    id: "momentum-dashboard",
    title: "Momentum Health Dashboard",
    subtitle: "Your Growth Vital Signs",
    description:
      "Track consistency score, inactivity risk, momentum stability, and queue health. Know exactly where you stand — and where you're headed.",
    icon: "Activity",
    gradient: "from-indigo-500 to-violet-700",
  },
  {
    id: "ai-resurrection",
    title: "AI Content Resurrection",
    subtitle: "Dead Content. Reborn.",
    description:
      "AI identifies your top-performing old content and breathes new life into it. Automatically resurfaces winners when your feed needs saving.",
    icon: "RotateCcw",
    gradient: "from-teal-500 to-cyan-700",
  },
] as const;
