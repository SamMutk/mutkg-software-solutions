import { ArrowRight, CheckCircle, Clock } from "lucide-react";
import { CASE_SCENARIOS } from "@/lib/siteData";

export default function CaseScenariosSection() {
  return (
    <section id="case-studies" className="scroll-mt-24 py-20 bg-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-electric-500">
            Proven Sector Blueprints
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight">
            Built for Operational Reality in Kenya
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Every system is engineered around intermittent connectivity, M-Pesa
            payment verification, clear staff roles, and fast team adoption.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {CASE_SCENARIOS.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-7 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-navy-900 text-white">
                    {item.sector}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-electric-500" />
                    {item.deliveryTimeline}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-navy-900 leading-snug">
                  {item.title}
                </h3>

                <div className="mt-4 space-y-3 text-sm text-slate-600">
                  <p>
                    <strong className="text-slate-800">Bottleneck:</strong>{" "}
                    {item.challenge}
                  </p>
                  <p>
                    <strong className="text-slate-800">Mutk-G Build:</strong>{" "}
                    {item.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 bg-emerald-50 px-3.5 py-2 rounded-xl mb-4">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>{item.impactMetric}</span>
                </div>

                <a
                  href="#quote-estimator"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric-500 hover:text-navy-900 transition"
                >
                  Scope a Similar System <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
