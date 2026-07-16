"use client";

import { useState } from "react";
import CustomOrderModal from "./CustomOrderModal";

interface Props {
  label?: string;
  variant?: "outline" | "filled";
}

export default function CustomOrderButton({ label = "Request Custom Order", variant = "outline" }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        style={
          variant === "filled"
            ? {
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#E85D26",
                color: "#FFFFFF",
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                fontWeight: 600,
                padding: "14px 28px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
              }
            : {
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "transparent",
                color: "#111111",
                fontFamily: "var(--font-body)",
                fontSize: "15px",
                fontWeight: 500,
                padding: "13px 24px",
                borderRadius: "8px",
                border: "1.5px solid #CCCCCC",
                cursor: "pointer",
              }
        }
      >
        {variant === "filled" && (
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
            <rect x="4" y="4" width="7" height="7" rx="1" stroke="white" strokeWidth="1.25" />
            <line x1="7.5" y1="1.5" x2="7.5" y2="4" stroke="white" strokeWidth="1.25" strokeLinecap="round" />
            <line x1="7.5" y1="11" x2="7.5" y2="13.5" stroke="white" strokeWidth="1.25" strokeLinecap="round" />
            <line x1="1.5" y1="7.5" x2="4" y2="7.5" stroke="white" strokeWidth="1.25" strokeLinecap="round" />
            <line x1="11" y1="7.5" x2="13.5" y2="7.5" stroke="white" strokeWidth="1.25" strokeLinecap="round" />
          </svg>
        )}
        {label}
      </button>
      <CustomOrderModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
