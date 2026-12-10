"use client";

import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Play,
  RotateCcw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { SANDBOX_PRESETS, SectorSandboxPreset } from "@/lib/siteData";

export default function ProductSandboxSection() {
  const [selectedId, setSelectedId] =
    useState<SectorSandboxPreset["id"]>("retail");
  const [simulatedCounts, setSimulatedCounts] = useState<
    Record<string, number>
  >({
    retail: 0,
    school: 0,
    clinic: 0,
  });

  const activePreset =
    SANDBOX_PRESETS.find((item) => item.id === selectedId) ||
    SANDBOX_PRESETS[0];

  const extraTxCount = simulatedCounts[activePreset.id] || 0;
  const liveRevenue =
    activePreset.dailyRevenueKes +
    extraTxCount * activePreset.sampleEntry.amountKes;

  const liveLogs = [
    ...Array.from({ length: extraTxCount }, (_, idx) => ({
      reference: `${activePreset.sampleEntry.reference}-${idx + 1}`,
      description: activePreset.sampleEntry.description,
      channel: activePreset.sampleEntry.channel,
      amountKes: activePreset.sampleEntry.amountKes,
      time: "Just now (Live Demo)",
    })),
    ...activePreset.recentLogs,
  ].slice(0, 4);

  const handleSimulate = () => {
    setSimulatedCounts((prev) => ({
      ...prev,
      [activePreset.id]: (prev[activePreset.id] || 0) + 1,
    }));
  };

  const handleReset = () => {
    setSimulatedCounts((prev) => ({
      ...prev,
      [activePreset.id]: 0,
    }));
  };

  return (
    <section
      id="sandbox"
      className="scroll-mt-24 py-20 bg-navy-900 text-white border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-electric-500/20 text-electric-500 border border-electric-500/30 mb-3">
              <Activity className="w-3.5 h-3.5" /> Interactive Product Preview
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Test Drive{" "}
              <span className="text-gold-500">SME Business Manager</span>
            </h2>
            <p className="mt-3 text-slate-300 max-w-2xl text-base">
              Switch between Kenyan business sectors and simulate a live M-Pesa
              transaction to see how Mutk-G automates collections, stock or fee
              ledgers, and audit trails.
            </p>
          </div>

          <div className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1.5 bg-white/5 p-1.5 rounded-xl border border-white/10 shrink-0">
            {SANDBOX_PRESETS.map((preset) => {
              const isActive = preset.id === activePreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSelectedId(preset.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? "bg-electric-500 text-white shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Simulated Workspace Window */}
        <div className="rounded-2xl bg-navy-900 border border-white/15 shadow-2xl overflow-hidden">
          {/* Top Window Bar */}
          <div className="px-5 py-3.5 bg-white/3 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-300">
                {activePreset.organizationSample} — Live Ledger Workspace
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleSimulate}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {activePreset.quickActionLabel}
              </button>
              {extraTxCount > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset demo counter"
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Metrics Row */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-5 border-b border-white/10">
            <div className="p-5 rounded-xl bg-white/4 border border-white/10">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Today&apos;s Verified Collections
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                KES {liveRevenue.toLocaleString()}
              </p>
              <p className="mt-1.5 text-xs text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {extraTxCount > 0
                  ? `+${extraTxCount} simulated payment${extraTxCount > 1 ? "s" : ""} posted`
                  : "Auto-synced with Daraja & Bank feeds"}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white/4 border border-white/10">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Mobile Money Share (M-Pesa)
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-bold text-gold-500">
                {activePreset.mpesaSharePercent}%
              </p>
              <p className="mt-1.5 text-xs text-slate-300 flex items-center gap-1">
                <Smartphone className="w-3.5 h-3.5 text-electric-500" />
                Zero manual SMS copy-pasting required
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white/4 border border-white/10">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                {activePreset.pendingItemsLabel}
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                {activePreset.pendingCount}
              </p>
              <p className="mt-1.5 text-xs text-slate-300 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Role-based audit log & eTIMS ready
              </p>
            </div>
          </div>

          {/* Live Ledger Table */}
          <div className="p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
                Real-Time Transaction & Audit Stream
              </h3>
              <a
                href="#quote-estimator"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-electric-500 hover:text-white transition whitespace-nowrap"
              >
                Request Custom Demo for Your Team{" "}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-170 table-fixed text-left border-collapse text-sm">
                <colgroup>
                  <col className="w-32" />
                  <col />
                  <col className="w-36" />
                  <col className="w-36" />
                  <col className="w-44" />
                </colgroup>
                <thead>
                  <tr className="border-b border-white/10 text-xs uppercase text-slate-400">
                    <th className="py-2.5 pr-4 whitespace-nowrap">Ref</th>
                    <th className="py-2.5 pr-4">Activity / Description</th>
                    <th className="py-2.5 px-4 whitespace-nowrap">Channel</th>
                    <th className="py-2.5 px-4 text-right whitespace-nowrap">
                      Amount (KES)
                    </th>
                    <th className="py-2.5 pl-4 text-right whitespace-nowrap">
                      Timestamp
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {liveLogs.map((row) => (
                    <tr
                      key={row.reference}
                      className={
                        row.time.includes("Live Demo")
                          ? "bg-emerald-500/10 text-white"
                          : "text-slate-300"
                      }
                    >
                      <td className="py-3 pr-4 font-mono text-xs text-gold-500 whitespace-nowrap">
                        {row.reference}
                      </td>
                      <td className="py-3 pr-4 font-medium truncate">
                        {row.description}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="inline-block px-2.5 py-0.5 rounded-md text-xs bg-white/10 text-slate-200 whitespace-nowrap">
                          {row.channel}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-semibold text-white text-right whitespace-nowrap tabular-nums">
                        KES {row.amountKes.toLocaleString()}
                      </td>
                      <td className="py-3 pl-4 text-right text-xs text-slate-400 whitespace-nowrap">
                        {row.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
