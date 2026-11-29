"use client";

import { useState } from "react";

export function Reveal({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        className="btn"
        onClick={() => setOpen(true)}
      >
        {label}
      </button>
    );
  }

  return <div className="border-t border-rule pt-8">{children}</div>;
}
