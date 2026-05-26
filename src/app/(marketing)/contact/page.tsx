import { Mail, Clock, ShieldAlert, ArrowRight, MessageSquare, AlertCircle } from "lucide-react";
import { APP_NAME } from "@/lib/constants";

export const metadata = {
  title: `Contact Us — ${APP_NAME}`,
  description: "Get in touch with our team for general questions, technical support, or enterprise pricing inquiry.",
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen pt-32 pb-24 overflow-hidden">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[20%] left-[-10%] h-[600px] w-[600px] rounded-full bg-violet-600/5 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-500/5 blur-[100px]" />
      </div>

      <div className="pointer-events-none absolute inset-0 dot-grid opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <span className="inline-block rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-violet-400 mb-4">
            Contact
          </span>
          <h1 id="contact-title" className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl mb-6">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/60">
            Have questions about our survival plans, custom AI training, or need help? We are online and ready to assist.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Contact Details (2/5 cols) */}
          <section className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-white/5 bg-[#12121a] p-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Customer Support</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-2">
                  Need help with your account, scheduling, or content vault?
                </p>
                <a id="support-email" href="mailto:support@ghostflow.ai" className="text-sm font-semibold text-violet-400 hover:text-violet-300">
                  support@ghostflow.ai
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/5 bg-[#12121a] p-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Operational Hours</h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  Our core support team operates Monday – Friday, 9:00 AM – 6:00 PM EST. We typically reply within 2-4 hours.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/5 bg-[#12121a] p-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Status Updates</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-2">
                  Check our status dashboard for system health.
                </p>
                <a href="/status" className="text-sm font-semibold text-emerald-400 hover:text-emerald-300">
                  Check System Status &rarr;
                </a>
              </div>
            </div>
          </section>

          {/* Form (3/5 cols) */}
          <section className="lg:col-span-3 rounded-2xl border border-white/5 bg-[#12121a] p-8 md:p-10 relative overflow-hidden backdrop-blur-xl">
            <h2 className="text-2xl font-bold text-white mb-6">Send Us a Message</h2>
            <form id="contact-form" className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    placeholder="Jane Doe"
                    className="w-full rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-white/20 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    required
                    placeholder="jane@example.com"
                    className="w-full rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-white/20 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">
                  Inquiry Topic
                </label>
                <select
                  id="contact-subject"
                  defaultValue=""
                  required
                  className="w-full rounded-xl border border-white/5 bg-[#12121a] px-4 py-3 text-sm text-white focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 appearance-none"
                >
                  <option value="" disabled>Select an option...</option>
                  <option value="general">General Inquiry</option>
                  <option value="billing">Billing &amp; Subscription</option>
                  <option value="support">Technical Support</option>
                  <option value="enterprise">API / Enterprise Packages</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">
                  How can we help you?
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="Tell us what you need support with..."
                  className="w-full rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-white/20 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
                />
              </div>

              <button
                type="submit"
                id="contact-submit"
                className="w-full group relative flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:shadow-violet-500/40 hover:brightness-110"
              >
                Send Message
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
