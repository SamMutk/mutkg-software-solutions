import React from "react";
import { MAINTENANCE_PLANS, DELIVERY_LIFECYCLE } from "@/lib/pricingData";
import { Check, Shield, Clock } from "lucide-react";

export function MaintenanceAndProcessSection() {
  return (
    <div className="space-y-20 pb-16 sm:pb-20">
      {/* Maintenance Plans Section */}
      <section
        id="maintenance"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-electric-500">
              The Partner That Stays
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 mt-2">
              Structured Maintenance &amp; Care Plans
            </h2>
            <p className="text-slate-600 mt-3 text-base leading-relaxed">
              Software loses value if abandoned after launch. Choose a clear,
              documented care plan with predictable monthly pricing and defined
              support standards.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 px-3.5 py-2 rounded-xl">
            <Clock className="w-4 h-4 text-electric-500" />
            Starting guide rates • Tailored to system complexity
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MAINTENANCE_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl p-6 flex flex-col justify-between transition ${
                plan.popular
                  ? "bg-navy-900 text-white border-2 border-gold-500 shadow-xl relative"
                  : "bg-white text-navy-900 border border-slate-200/90 shadow-xs"
              }`}
            >
              <div>
                {plan.popular && (
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-gold-500 text-navy-900 px-3 py-0.5 rounded-full mb-3">
                    Most Popular for SMEs
                  </span>
                )}
                <h3 className="text-lg font-bold">{plan.name}</h3>
                <div
                  className={`text-2xl font-extrabold mt-2 ${
                    plan.popular ? "text-gold-400" : "text-electric-600"
                  }`}
                >
                  {plan.priceLabel}
                </div>
                <p
                  className={`text-xs mt-1.5 ${
                    plan.popular ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {plan.target}
                </p>

                <ul className="mt-6 space-y-3 text-sm border-t border-current/10 pt-5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          plan.popular ? "text-gold-400" : "text-electric-500"
                        }`}
                      />
                      <span
                        className={
                          plan.popular ? "text-slate-200" : "text-slate-700"
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#quote-estimator"
                className={`mt-7 w-full inline-flex items-center justify-center text-sm font-semibold py-2.5 px-4 rounded-xl transition ${
                  plan.popular
                    ? "bg-electric-500 hover:bg-electric-600 text-white"
                    : "bg-offwhite hover:bg-navy-900 hover:text-white text-navy-900 border border-slate-200"
                }`}
              >
                Select {plan.name}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Delivery Lifecycle Section */}
      <section
        id="process"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <div className="rounded-3xl bg-navy-900 bg-circuit-grid text-white p-6 sm:p-10 lg:p-12 border border-white/10">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
              <Shield className="w-4 h-4" /> Transparent Delivery Discipline
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold mt-2">
              How We Take Your System From Idea to Production
            </h2>
            <p className="text-slate-300 mt-3 text-sm sm:text-base leading-relaxed">
              Every engagement follows a documented 6-stage lifecycle with clear
              acceptance criteria and milestone billing (50% deposit, 30%
              prototype, 20% handover).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DELIVERY_LIFECYCLE.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-navy-800/80 border border-white/10 p-5 space-y-2"
              >
                <span className="text-xs font-mono font-bold text-gold-400">
                  STAGE {item.step}
                </span>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.output}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
