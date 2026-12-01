import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  FileCheck2,
  ClipboardCheck,
  Ship,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import BusinessHours from "../components/BusinessHours";
import { getWhatsAppUrl } from "../config/siteConfig";

const QC_STEPS = [
  {
    step: "01",
    title: "Direct Sourcing & Origin Selection",
    desc: "Procurement directly from established farming clusters and processing units with lot-level traceability.",
  },
  {
    step: "02",
    title: "Grading & Physical Parameters",
    desc: "Inspection of purity, moisture, foreign matter/admixture, size/grade specs, and oil content against buyer requirements.",
  },
  {
    step: "03",
    title: "Lab Testing & Pre-Shipment QC",
    desc: "Batch verification and quality testing prior to dispatch so shipments match agreed contract specifications.",
  },
  {
    step: "04",
    title: "Container Stuffing & Sealing",
    desc: "Inspection of clean containers, export-grade packaging, weight verification, and seal documentation before dispatch.",
  },
];

const EXPORT_DOCUMENTS = [
  "Commercial Invoice",
  "Packing List",
  "Certificate of Origin",
  "Phytosanitary Certificate",
  "Bill of Lading (BL) / Air Waybill (AWB)",
  "Quality / Lab Analysis & Product Compliance Certificates (as applicable)",
];

export default function HowWeExport() {
  return (
    <main className="bg-white text-gray-900">
      {/* Header */}
      <section className="border-b border-gray-100 bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-green-700">
            Export Process &amp; Compliance
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            How We Export
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
            How we manage sourcing, quality control, container loading, and
            export documentation for international buyers.
          </p>
        </div>
      </section>

      {/* Quality Control (QC) */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-6 w-6 text-green-700" />
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Quality Control (QC)
            </h2>
          </div>
          <p className="mt-2 max-w-2xl text-gray-600">
            Every shipment follows a structured quality check from origin to
            container loading.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {QC_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <span className="inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">
                  Step {item.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Export Documents */}
      <section className="border-t border-gray-100 bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="h-6 w-6 text-green-700" />
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Export Documents
                </h2>
              </div>
              <p className="mt-2 text-gray-600">
                Standard shipping and trade documents prepared for smooth customs
                clearance and buyer verification.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {EXPORT_DOCUMENTS.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm font-medium text-gray-800"
                  >
                    <ClipboardCheck className="h-4 w-4 shrink-0 text-green-700" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hours & Quick Actions */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm space-y-6 h-fit">
              <div className="flex items-center gap-2 text-base font-bold text-gray-900">
                <Ship className="h-5 w-5 text-green-700" />
                <span>Buyer Desk &amp; Timings</span>
              </div>

              <BusinessHours showGbpLink={true} />

              <div className="flex flex-col gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
                >
                  <span>Request Quote / Sample</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={getWhatsAppUrl(
                    "Hello Global Planet, I would like export documents and QC details."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
                >
                  <MessageCircle className="h-4 w-4 text-green-700" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}