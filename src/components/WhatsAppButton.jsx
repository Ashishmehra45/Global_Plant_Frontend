import React from "react";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "../config/siteConfig";

export default function WhatsAppButton({ message }) {
  const href = getWhatsAppUrl(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${SITE_CONFIG.whatsapp.displayNumber})`}
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 rounded-full bg-green-600 px-4 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}