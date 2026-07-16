"use client";

import Link from "next/link";
import { useState } from "react";
import CustomOrderModal from "./CustomOrderModal";

function LogoCube() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <path d="M15 3L27 9.5L15 16L3 9.5L15 3Z" fill="#FF7B4B" />
      <path d="M27 9.5V20.5L15 27V16L27 9.5Z" fill="#E85D26" />
      <path d="M3 9.5L15 16V27L3 20.5V9.5Z" fill="#C24412" />
    </svg>
  );
}

const NAV_LINKS = [
  { href: "#products", label: "Products" },
  { href: "#materials", label: "Materials" },
  { href: "#about", label: "About" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [modalOpen, setModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        style={{
          backgroundColor: "#FFFFFF",
          borderBottom: "1px solid #E8E5E0",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 32px",
            height: "68px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}
          >
            <LogoCube />
            <div style={{ lineHeight: 1.1 }}>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "16px",
                  color: "#111111",
                  display: "block",
                }}
              >
                Newzenz
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "9px",
                  color: "#888888",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  display: "block",
                }}
              >
                3D Printing
              </span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div
            className="hidden lg:flex"
            style={{ alignItems: "center", gap: "32px" }}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  color: "#666666",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#111111")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#666666")}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button
              onClick={() => setModalOpen(true)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "#111111",
                color: "#FFFFFF",
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                fontWeight: 600,
                padding: "10px 20px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
              }}
            >
              {/* Sparkle icon */}
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                <path
                  d="M6.5 1L7.8 5.2L12 6.5L7.8 7.8L6.5 12L5.2 7.8L1 6.5L5.2 5.2L6.5 1Z"
                  fill="white"
                  opacity="0.85"
                />
              </svg>
              Custom Order
            </button>

            {/* Mobile hamburger */}
            <button
              className="flex lg:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                padding: "8px",
                border: "none",
                backgroundColor: "transparent",
                cursor: "pointer",
                color: "#111111",
              }}
              aria-label="Toggle menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                {menuOpen ? (
                  <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                ) : (
                  <>
                    <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div
            className="flex lg:hidden flex-col"
            style={{
              borderTop: "1px solid #E8E5E0",
              backgroundColor: "#FFFFFF",
              padding: "16px 32px 24px",
              gap: "0",
            }}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "15px",
                  color: "#666666",
                  textDecoration: "none",
                  padding: "12px 0",
                  borderBottom: "1px solid #F0EDE8",
                  display: "block",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <CustomOrderModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
