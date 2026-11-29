"use client";

import React, { useState, useEffect, useRef } from "react";
import { Lock } from "lucide-react";
import Image from "next/image";

interface ProtectedProfileImageProps {
  src?: string;
  alt?: string;
  className?: string;
  priority?: boolean;
}

export default function ProtectedProfileImage({
  src = "/profile.jpg",
  alt = "Kaviyarasu C. — Associate Software Engineer",
  className = "",
  priority = true,
}: ProtectedProfileImageProps) {
  const [imageError, setImageError] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleAttemptedSave = (e: React.MouseEvent | React.TouchEvent | React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setShowToast(true);
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = setTimeout(() => {
      setShowToast(false);
    }, 2200);
  };

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      handleAttemptedSave(e as unknown as React.MouseEvent);
    }
  };

  const imageSrc = imageError ? "/avatar-placeholder.svg" : src;

  return (
    <div
      className={`relative select-none ${className}`}
      onContextMenu={handleAttemptedSave}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Protected Profile Photo"
    >
      <div className="relative aspect-[4/4.6] w-full rounded-2xl overflow-hidden bg-background border border-rule">
        {/* Vintage warm vignette behind cutout */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(232, 155, 79, 0.16) 0%, rgba(200, 90, 43, 0.08) 45%, rgba(13, 14, 18, 0.35) 100%)",
          }}
        />
        <Image
          src={imageSrc}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 42vw, 420px"
          priority={priority}
          onError={() => setImageError(true)}
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          className="object-contain object-bottom pointer-events-none sepia-[0.14] contrast-[1.05] saturate-[0.9]"
          style={{
            WebkitTouchCallout: "none",
            WebkitUserSelect: "none",
            userSelect: "none",
          }}
        />

        {/* Invisible Ghost Shield Overlay */}
        <div
          className="absolute inset-0 z-20 cursor-default bg-transparent"
          onContextMenu={handleAttemptedSave}
          onDragStart={handleAttemptedSave}
          onClick={(e) => e.stopPropagation()}
          title="Kaviyarasu C. — Associate Software Engineer"
        />

        {/* Subtle bottom gradient for clean edge integration */}
        <div
          className="absolute inset-x-0 bottom-0 h-24 pointer-events-none bg-gradient-to-t from-black/35 to-transparent"
          aria-hidden="true"
        />

        {/* Protection Feedback Toast */}
        <div
          className={`absolute bottom-4 left-1/2 -translate-x-1/2 z-30 transition-[opacity,transform] duration-200 ease-out pointer-events-none ${
            showToast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <div className="px-3.5 py-2 rounded-lg bg-surface border border-rule text-content flex items-center gap-2 text-xs whitespace-nowrap">
            <Lock size={13} strokeWidth={1.5} className="text-accent shrink-0" />
            <span className="font-medium">Image download protected</span>
          </div>
        </div>
      </div>
    </div>
  );
}
