"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/profile";

export default function Footer() {
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-rule py-8 text-xs sm:text-sm text-content-secondary">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-medium text-content-primary">{PROFILE.name}</span>
          <span className="text-rule">/</span>
          <span>Chennai, India{timeStr ? ` · ${timeStr} IST` : ""}</span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-content-secondary hover:text-content-primary transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-2 py-1"
        >
          <span>Back to top</span>
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
