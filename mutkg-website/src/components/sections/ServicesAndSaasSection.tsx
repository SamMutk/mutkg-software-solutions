import React from "react";
import { CORE_SERVICES, SME_SAAS_MODULES } from "@/lib/offeringsData";
import { Check, Sparkles, ArrowUpRight, Boxes } from "lucide-react";

export function ServicesAndSaasSection() {
  return (
    <div className="space-y-20 py-16 sm:py-20">
      {/* Services Bento Section */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-electric-500">
            What We Deliver
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 mt-2">
            Practical Software &amp; Reliable Support
          </h2>
          <p className="text-slate-600 mt-3 text-base leading-relaxed">
            Instead of selling complex software you do not need, we map your
            current workflow first and deliver clean systems built to last.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className={`rounded-2xl p-6 sm:p-7 transition border flex flex-col justify-between ${
                service.featured
                  ? "bg-navy-900 text-white border-navy-800 shadow-lg"
                  : "bg-white text-navy-900 border-slate-200/90 hover:border-electric-500/50 shadow-xs"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full shrink-0 ${
                      service.featured
                        ? "bg-gold-500/20 text-gold-400 border border-gold-500/40"
                        : "bg-offwhite text-electric-600 border border-slate-200"
                    }`}
                  >
                    {service.priceHint}
                  </span>
                </div>

                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    service.featured ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {service.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check
                        className={`w-4 h-4 shrink-0 ${
                          service.featured
                            ? "text-gold-400"
                            : "text-electric-500"
                        }`}
                      />
                      <span
                        className={
                          service.featured ? "text-slate-200" : "text-slate-700"
                        }
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-current/10 flex items-center justify-between">
                <span
                  className={`text-xs font-medium ${
                    service.featured ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Written scope &amp; milestone terms
                </span>
                <a
                  href="#quote-estimator"
                  className={`inline-flex items-center gap-1 text-sm font-semibold ${
                    service.featured
                      ? "text-gold-400 hover:text-gold-300"
                      : "text-electric-600 hover:text-electric-500"
                  }`}
                >
                  Scope this service <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Flagship SaaS Spotlight: SME Business Manager */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-100">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-electric-600 bg-electric-500/10 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" /> Flagship SaaS Product
                Strategy
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 mt-3">
                SME Business Manager
              </h2>
              <p className="text-slate-600 mt-2.5 text-sm sm:text-base leading-relaxed">
                Designed for small businesses tired of scattered notebooks and
                spreadsheets. Start with focused core modules and expand as your
                business grows—without paying for clutter upfront.
              </p>
            </div>

            <a
              href="#quote-estimator"
              className="inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-5 py-3 rounded-xl transition shrink-0"
            >
              <Boxes className="w-4 h-4 text-gold-500" />
              Request Early Demo / Pilot
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {SME_SAAS_MODULES.map((mod) => (
              <div
                key={mod.name}
                className="rounded-xl bg-offwhite border border-slate-200/80 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-navy-900 text-base">
                      {mod.name}
                    </h3>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        mod.stage === "MVP"
                          ? "bg-electric-500/15 text-electric-600"
                          : mod.stage === "Commercial"
                            ? "bg-gold-500/20 text-gold-600"
                            : "bg-navy-900/10 text-navy-800"
                      }`}
                    >
                      {mod.stage}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
