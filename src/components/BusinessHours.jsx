import React from "react";
import { Clock, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";

export default function BusinessHours({
  showGbpLink = true,
  compact = false,
  className = "",
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Clock className="h-4 w-4 text-green-600 shrink-0" />
        <span>Business Hours</span>
      </div>

      <div
        className={`text-sm ${
          compact ? "space-y-1 text-gray-300" : "space-y-1.5 text-gray-600"
        }`}
      >
        <p>{SITE_CONFIG.businessHours.ist}</p>
        <p>{SITE_CONFIG.businessHours.gmt}</p>
      </div>

      {showGbpLink && SITE_CONFIG.googleBusinessProfileUrl && (
        <div className="pt-1">
          <a
            href={SITE_CONFIG.googleBusinessProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-green-600 underline-offset-4 hover:underline"
          >
            <span>Google Business Profile</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </div>
  );
}