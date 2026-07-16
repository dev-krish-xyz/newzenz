"use client";

import { useState } from "react";
import CustomOrderModal from "./CustomOrderModal";

export default function CustomOrderCTA() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "96px 24px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "24px",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "#6B6B68",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          Don&apos;t see what you need?
        </p>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(26px, 3vw, 36px)",
            fontWeight: 600,
            color: "#16161A",
            maxWidth: "560px",
            lineHeight: 1.2,
          }}
        >
          We print to spec.
          <br />
          Describe it — we&apos;ll build it.
        </h2>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "16px",
            color: "#6B6B68",
            maxWidth: "440px",
            lineHeight: 1.6,
          }}
        >
          Send dimensions, a sketch, or even a rough idea. We&apos;ll quote within 24 hours.
        </p>

        <button
          onClick={() => setOpen(true)}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "15px",
            color: "#FFFFFF",
            backgroundColor: "#2546E0",
            padding: "12px 24px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Start custom order →
        </button>
      </section>

      <CustomOrderModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
