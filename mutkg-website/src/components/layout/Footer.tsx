import React from "react";
import { cacheLife } from "next/cache";
import { MutkGLogo } from "@/components/brand/MutkGLogo";
import { CORE_REGIONS, SITE_CONFIG, getWhatsAppUrl } from "@/lib/siteData";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  FileSpreadsheet,
} from "lucide-react";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <>
      <footer
        id="contact"
        className="bg-navy-900 text-slate-300 border-t border-white/10 pb-20 md:pb-0"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Positioning */}
          <div className="space-y-4">
            <MutkGLogo variant="light" showTagline />
            <p className="text-sm text-slate-400 leading-relaxed">
              The technology partner that stays—helping SMEs, schools, clinics,
              and growing organizations build, automate, and maintain reliable
              software.
            </p>
          </div>

          {/* Column 2: Core Offerings */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#services" className="hover:text-gold-500 transition">
                  Custom Web &amp; Business Systems
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-gold-500 transition">
                  SME Business Manager (SaaS)
                </a>
              </li>
              <li>
                <a
                  href="#maintenance"
                  className="hover:text-gold-500 transition"
                >
                  Maintenance &amp; Care Plans
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-500 transition">
                  M-Pesa &amp; Workflow Integrations
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Footprint */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Service Footprint
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              {CORE_REGIONS.map((region) => (
                <li key={region} className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                  <span>{region}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Connect With Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-gold-500 transition"
                >
                  <Mail className="w-4 h-4 text-electric-400 shrink-0" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.whatsappNumber}`}
                  className="inline-flex items-center gap-2.5 hover:text-gold-500 transition"
                >
                  <Phone className="w-4 h-4 text-electric-400 shrink-0" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp Business
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Compliance Bar */}
        <div className="border-t border-white/10 bg-navy-950/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>
              &copy;{" "}
              <React.Suspense fallback="2026">
                <CopyrightYear />
              </React.Suspense>{" "}
              {SITE_CONFIG.companyName} All rights reserved.
            </p>
            <p className="text-center sm:text-right">
              Built with security, data protection, and transparent scope
              discipline in mind.
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Quick-Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-navy-950/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5 flex items-center gap-2.5">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2.5 px-3 rounded-lg transition"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
        <a
          href="#quote-estimator"
          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-electric-500 hover:bg-electric-600 text-white text-xs font-semibold py-2.5 px-3 rounded-lg transition"
        >
          <FileSpreadsheet className="w-4 h-4" />
          Get Quote
        </a>
      </div>
    </>
  );
}
