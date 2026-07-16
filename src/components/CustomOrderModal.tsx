"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { customOrderLink } from "@/lib/whatsapp";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function CustomOrderModal({ open, onClose }: Props) {
  const [form, setForm] = useState({
    name: "",
    description: "",
    material: "",
    quantity: "",
    contact: "",
  });
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => firstInputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const link = customOrderLink(form);
    window.open(link, "_blank", "noopener,noreferrer");
    onClose();
    setForm({ name: "", description: "", material: "", quantity: "", contact: "" });
  }

  const inputStyle = {
    backgroundColor: "#F8F7F5",
    border: "1px solid #E8E5E0",
    color: "#111111",
    fontFamily: "var(--font-body)",
    fontSize: "15px",
    padding: "10px 12px",
    borderRadius: "4px",
    width: "100%",
    outline: "none",
  };

  const labelStyle = {
    fontSize: "12px",
    color: "#16161A",
    fontFamily: "var(--font-body)",
    fontWeight: 500,
    marginBottom: "4px",
    display: "block",
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40"
            style={{ backgroundColor: "rgba(22,22,26,0.5)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              className="relative w-full sm:max-w-lg rounded-t-xl sm:rounded-xl overflow-hidden"
              style={{ backgroundColor: "#FFFFFF", maxHeight: "90dvh", overflowY: "auto" }}
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              role="dialog"
              aria-modal="true"
              aria-label="Custom Order"
            >
              <div className="p-6 border-b" style={{ borderColor: "#DAD7CF" }}>
                <div className="flex items-center justify-between">
                  <h2
                    className="text-xl font-semibold"
                    style={{ fontFamily: "var(--font-display)", color: "#16161A" }}
                  >
                    Custom Order
                  </h2>
                  <button
                    onClick={onClose}
                    className="text-slate-500 hover:text-ink transition-colors p-1"
                    aria-label="Close"
                    style={{ color: "#6B6B68" }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M15 5L5 15M5 5l10 10"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>
                <p className="mt-1 text-sm" style={{ color: "#6B6B68", fontFamily: "var(--font-body)" }}>
                  Describe what you need — we&apos;ll reply on WhatsApp within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
                <div>
                  <label style={labelStyle}>Item name *</label>
                  <input
                    ref={firstInputRef}
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Cable management clip"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Description *</label>
                  <textarea
                    required
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Dimensions, purpose, any references…"
                    rows={3}
                    style={{ ...inputStyle, resize: "vertical" }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label style={labelStyle}>Material</label>
                    <input
                      value={form.material}
                      onChange={(e) => setForm({ ...form, material: e.target.value })}
                      placeholder="PLA, PETG, ASA…"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Quantity</label>
                    <input
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      placeholder="1"
                      style={inputStyle}
                    />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Your WhatsApp / contact *</label>
                  <input
                    required
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    placeholder="+91 98765 43210"
                    style={inputStyle}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full py-3 rounded font-medium transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: "#E85D26",
                    color: "#FFFFFF",
                    fontFamily: "var(--font-body)",
                    fontSize: "15px",
                  }}
                >
                  Send on WhatsApp →
                </button>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
