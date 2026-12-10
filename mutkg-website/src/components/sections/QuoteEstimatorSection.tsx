"use client";

import React, { useState } from "react";
import { PROJECT_TYPES, MAINTENANCE_PLANS } from "@/lib/pricingData";
import { getWhatsAppUrl } from "@/lib/siteData";
import {
  Calculator,
  CheckCircle2,
  MessageCircle,
  Send,
  Loader2,
} from "lucide-react";

const SECTORS = [
  "Retail / Wholesale / Distributor",
  "Private School / Training College",
  "Clinic / Healthcare Practice",
  "Professional Firm / SACCO / NGO",
  "Startup / Entrepreneur",
];

function formatKes(amount: number): string {
  return `KES ${amount.toLocaleString("en-KE")}`;
}

export function QuoteEstimatorSection() {
  const [selectedProjectId, setSelectedProjectId] = useState(
    PROJECT_TYPES[1].id,
  );
  const [selectedCareId, setSelectedCareId] = useState<string>("business");
  const [sector, setSector] = useState(SECTORS[0]);
  const [businessName, setBusinessName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<number | null>(null);

  const selectedProject =
    PROJECT_TYPES.find((p) => p.id === selectedProjectId) || PROJECT_TYPES[1];
  const selectedCare = MAINTENANCE_PLANS.find((m) => m.id === selectedCareId);

  const depositMin = Math.round(selectedProject.minKes * 0.5);
  const depositMax = Math.round(selectedProject.maxKes * 0.5);

  const whatsappSummary = `Hello Mutk-G Software Solutions, I would like a formal quotation${referenceId ? ` (Ref #MG-${referenceId})` : ""}:
- Sector: ${sector}
- Solution: ${selectedProject.label} (${formatKes(selectedProject.minKes)} - ${formatKes(selectedProject.maxKes)})
- Care Plan: ${selectedCare ? `${selectedCare.name} (${selectedCare.priceLabel})` : "None selected"}
- Business: ${businessName || "Not specified"}
- Contact: ${contactName || "Not specified"}`;

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    try {
      const response = await fetch(`${apiBase}/api/v1/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact_name: contactName.trim(),
          business_name: businessName.trim() || null,
          phone_or_email: phoneOrEmail.trim(),
          sector,
          project_type_id: selectedProject.id,
          project_label: selectedProject.label,
          estimated_min_kes: selectedProject.minKes,
          estimated_max_kes: selectedProject.maxKes,
          care_plan_id: selectedCareId,
          notes: notes.trim() || null,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setReferenceId(data.id);
      }
    } catch {
      // Graceful fallback: still allow immediate WhatsApp handoff if API is unreachable
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  }

  return (
    <section
      id="quote-estimator"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 scroll-mt-24"
    >
      <div className="rounded-3xl bg-white border border-slate-200/90 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-navy-900 text-white px-6 sm:px-10 py-8 border-b border-white/10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
            <Calculator className="w-4 h-4" /> Interactive Scope &amp; Budget
            Planner
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">
            Estimate Your Project Investment in KES
          </h2>
          <p className="text-slate-300 text-sm mt-1.5 max-w-2xl">
            Select your solution type and ongoing care preference to view an
            indicative starting range and milestone schedule before requesting a
            tailored proposal.
          </p>
        </div>

        <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Interactive Configurator */}
          <div className="lg:col-span-7 space-y-7">
            <div>
              <label className="block text-sm font-bold text-navy-900 mb-3">
                1. What do you want to build or integrate?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROJECT_TYPES.map((item) => {
                  const active = item.id === selectedProjectId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedProjectId(item.id);
                        setSubmitted(false);
                      }}
                      className={`text-left p-4 rounded-xl border transition ${
                        active
                          ? "bg-navy-900 text-white border-navy-900 shadow-sm"
                          : "bg-offwhite text-navy-900 border-slate-200 hover:border-electric-500"
                      }`}
                    >
                      <div className="font-bold text-sm">{item.label}</div>
                      <div
                        className={`text-xs font-semibold mt-1 ${
                          active ? "text-gold-400" : "text-electric-600"
                        }`}
                      >
                        {formatKes(item.minKes)} – {formatKes(item.maxKes)}
                      </div>
                      <div
                        className={`text-xs mt-1.5 line-clamp-2 ${
                          active ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {item.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="sector-select"
                className="block text-sm font-bold text-navy-900 mb-2"
              >
                2. Your Organization Category
              </label>
              <select
                id="sector-select"
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-offwhite px-4 py-3 text-sm font-medium text-navy-900 focus:border-electric-500 focus:outline-none"
              >
                {SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-navy-900 mb-2.5">
                3. Post-Launch Maintenance &amp; Support Plan
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedCareId("none")}
                  className={`p-3 rounded-xl border text-left text-xs transition ${
                    selectedCareId === "none"
                      ? "bg-navy-900 text-white border-navy-900"
                      : "bg-offwhite text-navy-900 border-slate-200 hover:border-electric-500"
                  }`}
                >
                  <div className="font-bold">None for now</div>
                  <div className="opacity-75 mt-0.5">Handover only</div>
                </button>
                {MAINTENANCE_PLANS.map((plan) => {
                  const active = selectedCareId === plan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setSelectedCareId(plan.id)}
                      className={`p-3 rounded-xl border text-left text-xs transition ${
                        active
                          ? "bg-navy-900 text-white border-navy-900"
                          : "bg-offwhite text-navy-900 border-slate-200 hover:border-electric-500"
                      }`}
                    >
                      <div className="font-bold">{plan.name}</div>
                      <div
                        className={`mt-0.5 font-semibold ${
                          active ? "text-gold-400" : "text-electric-600"
                        }`}
                      >
                        {plan.priceLabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Estimate Summary & Lead Capture */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-offwhite border border-slate-200 p-6 space-y-5">
              <div className="border-b border-slate-200 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Indicative Build Investment
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-navy-900 mt-1">
                  {formatKes(selectedProject.minKes)} –{" "}
                  {formatKes(selectedProject.maxKes)}
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Estimated timeline:{" "}
                  <span className="font-semibold text-navy-900">
                    {selectedProject.timeline}
                  </span>
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <div className="font-bold text-navy-900 uppercase tracking-wider">
                  Standard Payment Milestones
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>50% Commencement Deposit</span>
                  <span className="font-semibold">
                    {formatKes(depositMin)} – {formatKes(depositMax)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>30% Working Prototype Milestone</span>
                  <span className="font-semibold">Upon demo review</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>20% Final Acceptance &amp; Handover</span>
                  <span className="font-semibold">Upon sign-off</span>
                </div>
                {selectedCare && (
                  <div className="pt-2 border-t border-slate-200 flex justify-between text-electric-600 font-semibold">
                    <span>Ongoing {selectedCare.name}</span>
                    <span>{selectedCare.priceLabel}</span>
                  </div>
                )}
              </div>

              {submitted ? (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900 space-y-2">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    {referenceId
                      ? `Scope Logged (Ref #MG-${referenceId})`
                      : "Scope Request Prepared!"}
                  </div>
                  <p className="text-xs leading-relaxed">
                    Thank you, {contactName || "Partner"}. Your project scope
                    has been recorded. You can also send it directly on WhatsApp
                    for a same-day discovery call.
                  </p>
                  <a
                    href={getWhatsAppUrl(whatsappSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2.5 px-4 rounded-lg transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Scope via WhatsApp Now
                  </a>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-3 pt-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-electric-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Business / School / Organization Name"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-electric-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Phone (WhatsApp) or Email *"
                    value={phoneOrEmail}
                    onChange={(e) => setPhoneOrEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-electric-500 focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    placeholder="Briefly describe what problem you want to solve..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-electric-500 focus:outline-none"
                  />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-electric-500 hover:bg-electric-600 disabled:opacity-60 text-white text-sm font-semibold py-3 px-4 rounded-xl transition cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting Scope...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Request Formal Quotation
                      </>
                    )}
                  </button>

                  <a
                    href={getWhatsAppUrl(whatsappSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 border border-slate-300 bg-white hover:bg-slate-50 text-navy-900 text-xs font-semibold py-2.5 px-4 rounded-xl transition"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    Send Directly via WhatsApp
                  </a>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
