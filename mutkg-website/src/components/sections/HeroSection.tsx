import React from "react";
import { ArrowRight, ShieldCheck, Layers, Headphones } from "lucide-react";

export function HeroSection() {
  return (
    <section className="bg-navy-900 bg-circuit-grid text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Positioning & CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-gold-500/40 px-3.5 py-1.5 text-xs font-semibold text-gold-400">
            <span className="h-2 w-2 rounded-full bg-gold-500" />
            Kenya &amp; East Africa • Custom Software • Automation • SaaS
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.12] text-white">
            Building Software.{" "}
            <span className="text-electric-400">Sustaining Growth.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Mutk-G Software Solutions is the technology partner that stays. We
            help SMEs, schools, clinics, and growing organizations replace
            scattered spreadsheets and manual bottlenecks with dependable
            systems, clear pricing, and ongoing care.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <a
              href="#quote-estimator"
              className="inline-flex items-center justify-center gap-2 bg-electric-500 hover:bg-electric-600 text-white font-semibold px-6 py-3.5 rounded-xl transition shadow-md shadow-electric-500/20"
            >
              Request a Quotation
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold px-6 py-3.5 rounded-xl transition"
            >
              Explore SME Business Manager
            </a>
          </div>

          {/* Trust Pillars */}
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 text-sm">
            <div className="flex items-center gap-2.5 text-slate-300">
              <Layers className="w-4 h-4 text-electric-400 shrink-0" />
              <span>Scope-disciplined builds</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <Headphones className="w-4 h-4 text-gold-500 shrink-0" />
              <span>Ongoing care contracts</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Security-first delivery</span>
            </div>
          </div>
        </div>

        {/* Right Column: Executive Value Summary Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-navy-800/90 border border-white/10 p-6 sm:p-7 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-gold-400 font-semibold">
                  Operational Promise
                </p>
                <h2 className="text-lg font-bold text-white mt-0.5">
                  Built Around Real Workflows
                </h2>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-electric-500/15 text-electric-400 border border-electric-500/30">
                B2B &amp; SME Ready
              </span>
            </div>

            <div className="space-y-4 text-sm">
              <div className="p-3.5 rounded-xl bg-navy-900/80 border border-white/5">
                <div className="flex items-center justify-between font-semibold text-white">
                  <span>1. Custom Software &amp; Web</span>
                  <span className="text-gold-400 text-xs">
                    Initial Cash Flow
                  </span>
                </div>
                <p className="text-slate-400 mt-1 text-xs leading-relaxed">
                  Websites, management systems, APIs, and workflow automation
                  scoped clearly with milestone deliverables.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-navy-900/80 border border-white/5">
                <div className="flex items-center justify-between font-semibold text-white">
                  <span>2. Maintenance &amp; Support</span>
                  <span className="text-electric-400 text-xs">
                    Recurring Stability
                  </span>
                </div>
                <p className="text-slate-400 mt-1 text-xs leading-relaxed">
                  Structured monthly care plans covering backups, updates,
                  monitoring, and defined response targets.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-navy-900/80 border border-white/5">
                <div className="flex items-center justify-between font-semibold text-white">
                  <span>3. Reusable SaaS Products</span>
                  <span className="text-emerald-400 text-xs">
                    Scalable Growth
                  </span>
                </div>
                <p className="text-slate-400 mt-1 text-xs leading-relaxed">
                  Modular tools starting with SME Business Manager for sales,
                  expense, and cash-flow clarity.
                </p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-slate-400 border-t border-white/10">
              <span>
                Focused outreach: Nairobi, Kiambu, Machakos &amp; Nakuru
              </span>
              <a
                href="#quote-estimator"
                className="text-gold-400 hover:text-gold-300 font-semibold"
              >
                Estimate scope &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
