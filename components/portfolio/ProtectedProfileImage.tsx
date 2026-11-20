"use client";

import React, { useState, useEffect, useRef } from "react";
import { ShieldCheck, Lock, Sparkles, UserCheck } from "lucide-react";
import Image from "next/image";

interface ProtectedProfileImageProps {
  src?: string;
  alt?: string;
  className?: string;
  priority?: boolean;
}

export default function ProtectedProfileImage({
  src = "/profile.jpg",
  alt = "Kaviyarasu C. - Associate Software Engineer",
  className = "",
  priority = true,
}: ProtectedProfileImageProps) {
  const [imageError, setImageError] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleAttemptedSave = (e: React.MouseEvent | React.TouchEvent | React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Trigger visual security badge toast
    setShowToast(true);
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = setTimeout(() => {
      setShowToast(false);
    }, 2400);
  };

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  // Intercept save shortcut (Ctrl+S / Cmd+S)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      handleAttemptedSave(e as unknown as React.MouseEvent);
    }
  };

  const imageSrc = imageError ? "/avatar-placeholder.svg" : src;

  return (
    <div
      className={`relative group select-none ${className}`}
      onContextMenu={handleAttemptedSave}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Protected Profile Asset"
    >
      {/* Outer Card Shell with Carex luminous glow */}
      <div className="relative rounded-3xl overflow-hidden bg-surface border border-rule shadow-soft-md transition-all duration-300 group-hover:shadow-soft-lg group-hover:border-accent/40">
        
        {/* Layer 1: Image container with pointer-events disabled on the img itself */}
        <div className="relative aspect-[4/4.8] w-full overflow-hidden bg-surface-muted">
          <Image
            src={imageSrc}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 420px"
            priority={priority}
            onError={() => setImageError(true)}
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            className="object-cover object-center pointer-events-none transition-transform duration-500 ease-out group-hover:scale-[1.02] filter contrast-[1.02]"
            style={{
              WebkitTouchCallout: "none",
              WebkitUserSelect: "none",
              userSelect: "none",
            }}
          />

          {/* Layer 2: Transparent Ghost Shield (Invisible overlay intercepting all cursor & touch events) */}
          <div
            className="absolute inset-0 z-20 cursor-default bg-transparent"
            onContextMenu={handleAttemptedSave}
            onDragStart={handleAttemptedSave}
            onClick={(e) => e.stopPropagation()}
            title="Kaviyarasu C. • Associate Software Engineer"
          />

          {/* Layer 3: Subtle Aesthetic Vignette & Gradient Lighting */}
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent opacity-90" />

          {/* Layer 4: Top Security Status Pill */}
          <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between pointer-events-none">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/75 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Available for Hire</span>
            </div>

            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/75 backdrop-blur-md border border-white/15 text-[10px] font-medium text-slate-200">
              <Lock size={10} className="text-accent" />
              <span>Protected</span>
            </div>
          </div>

          {/* Layer 5: Bottom Watermark & Identity Stamp */}
          <div className="absolute bottom-4 left-4 right-4 z-20 pointer-events-none text-white space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold tracking-tight drop-shadow-sm text-white">
                Kaviyarasu C.
              </h3>
              <span className="px-2 py-0.5 rounded-md bg-accent/90 text-white text-[10px] font-semibold tracking-wider uppercase backdrop-blur-sm">
                L1 Engineer
              </span>
            </div>
            <p className="text-xs text-slate-200/90 drop-shadow-sm flex items-center gap-1.5">
              <span>Arizon Digital</span>
              <span className="opacity-60">•</span>
              <span>Chennai, India</span>
            </p>
          </div>
        </div>

        {/* Footer Meta Row on the Card */}
        <div className="p-4 bg-surface border-t border-rule flex items-center justify-between text-xs text-content-secondary">
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-accent" />
            <span className="font-medium text-content-primary">Verified Engineer Profile</span>
          </div>
          <span className="text-[11px] text-content-muted">© Arizon Digital</span>
        </div>
      </div>

      {/* Security Toast Notification (Appears when right-click or drag is intercepted) */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 transition-all duration-300 pointer-events-none ${
          showToast ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <div className="px-4 py-3 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-accent/40 text-white shadow-2xl flex items-center gap-3 text-xs min-w-[240px]">
          <div className="p-1.5 rounded-xl bg-accent/20 text-accent shrink-0">
            <Lock size={16} />
          </div>
          <div>
            <div className="font-semibold text-white">Image Protected</div>
            <div className="text-[11px] text-slate-300 mt-0.5">
              Asset download &amp; copying are restricted.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
