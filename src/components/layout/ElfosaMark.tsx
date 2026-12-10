import React from "react";

export function ElfosaMark({
  className = "h-10 w-10",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src="/logo-fokussalam.png"
      alt="Logo LDK Fokus Salam UPI Purwakarta"
      width={64}
      height={64}
      fetchPriority={priority ? "high" : undefined}
      className={`object-contain select-none ${className}`}
    />
  );
}
