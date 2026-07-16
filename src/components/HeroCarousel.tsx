"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Product } from "@/types/product";

const INTERVAL = 2500;
const ACCENTS = ["#E85D26", "#0EA5E9", "#8B5CF6", "#F59E0B", "#10B981", "#EC4899"];

function hasRealImage(product: Product) {
  return product.images[0]?.url && product.images[0].url !== "/placeholder.svg";
}

function Thumbnail({
  product,
  color,
  active,
}: {
  product: Product;
  color: string;
  active: boolean;
}) {
  const real = hasRealImage(product);
  return (
    <div
      style={{
        width: "48px",
        height: "48px",
        borderRadius: "8px",
        backgroundColor: "#1A1A1A",
        border: `2px solid ${active ? color : "rgba(255,255,255,0.15)"}`,
        overflow: "hidden",
        position: "relative",
        transition: "border-color 0.2s, transform 0.2s",
        flexShrink: 0,
        transform: active ? "scale(1.08)" : "scale(1)",
      }}
    >
      {real ? (
        <Image
          src={product.images[0].url}
          alt={product.images[0].alt}
          fill
          className="object-cover object-top"
          sizes="48px"
        />
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at 50% 40%, ${color}35 0%, transparent 70%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="20" height="17" viewBox="0 0 24 20" fill="none">
            <path d="M12 2L20 6L12 10L4 6L12 2Z" fill="rgba(255,255,255,0.2)" stroke={color} strokeWidth="0.75" />
            <path d="M20 6L20 14L12 18L12 10Z" fill="rgba(255,255,255,0.1)" stroke={color} strokeWidth="0.75" />
            <path d="M4 6L12 10L12 18L4 14Z" fill="rgba(255,255,255,0.07)" stroke={color} strokeWidth="0.75" />
          </svg>
        </div>
      )}
    </div>
  );
}

export default function HeroCarousel({ products }: { products: Product[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const n = products.length;
  const next = useCallback(() => setCurrent((c) => (c + 1) % n), [n]);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + n) % n), [n]);

  useEffect(() => {
    if (paused || n === 0) return;
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [next, paused, n]);

  if (n === 0) return null;

  const product = products[current];
  const color = ACCENTS[current % ACCENTS.length];
  const real = hasRealImage(product);

  return (
    <div
      style={{
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
        backgroundColor: "#0D0D0D",
        aspectRatio: "4 / 3",
        userSelect: "none",
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-card image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          style={{ position: "absolute", inset: 0, overflow: "hidden" }}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {real ? (
            <Image
              src={product.images[0].url}
              alt={product.images[0].alt}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 0px, 48vw"
              priority={current === 0}
            />
          ) : (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `radial-gradient(ellipse at 50% 30%, ${color}28 0%, transparent 65%)`,
              }}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Top vignette — counter readability */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "90px",
          background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)",
          zIndex: 5,
          pointerEvents: "none",
        }}
      />

      {/* Bottom stepped gradient — deepens toward text */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "65%",
          background:
            "linear-gradient(to top, rgba(0,0,0,0.97) 0%, rgba(0,0,0,0.88) 20%, rgba(0,0,0,0.7) 40%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.1) 80%, transparent 100%)",
          zIndex: 5,
          pointerEvents: "none",
        }}
      />

      {/* Counter + progress */}
      <div
        style={{
          position: "absolute",
          top: "18px",
          left: "22px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          zIndex: 10,
        }}
      >
        <span
          style={{
            color: "rgba(255,255,255,0.9)",
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            letterSpacing: "0.06em",
          }}
        >
          {String(current + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <div
          style={{
            width: "64px",
            height: "2px",
            backgroundColor: "rgba(255,255,255,0.18)",
            borderRadius: "2px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              backgroundColor: color,
              borderRadius: "2px",
              width: `${((current + 1) / n) * 100}%`,
              transition: "width 0.35s ease",
            }}
          />
        </div>
      </div>

      {/* Prev arrow */}
      <button
        onClick={prev}
        aria-label="Previous"
        style={{
          position: "absolute",
          left: "14px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          backgroundColor: "rgba(0,0,0,0.4)",
          border: "1px solid rgba(255,255,255,0.2)",
          color: "#fff",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
          backdropFilter: "blur(8px)",
          transition: "background-color 0.15s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.65)")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.4)")}
      >
        <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
          <path d="M9 11.5L4.5 7L9 2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Next arrow */}
      <button
        onClick={next}
        aria-label="Next"
        style={{
          position: "absolute",
          right: "14px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          backgroundColor: "rgba(0,0,0,0.4)",
          border: "1px solid rgba(255,255,255,0.2)",
          color: "#fff",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
          backdropFilter: "blur(8px)",
          transition: "background-color 0.15s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.65)")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.4)")}
      >
        <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
          <path d="M5 2.5L9.5 7L5 11.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Bottom info panel — sits over gradient */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "0 22px 20px",
          zIndex: 10,
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.28 }}
          >
            <p
              style={{
                color: color,
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                marginBottom: "5px",
              }}
            >
              {product.category}
            </p>
            <h3
              style={{
                color: "#FFFFFF",
                fontFamily: "var(--font-display)",
                fontSize: "19px",
                fontWeight: 700,
                marginBottom: "4px",
                lineHeight: 1.2,
              }}
            >
              {product.name}
            </h3>
            <p
              style={{
                color: "rgba(255,255,255,0.55)",
                fontFamily: "var(--font-body)",
                fontSize: "12px",
                lineHeight: 1.5,
                marginBottom: "16px",
              }}
            >
              {product.description.length > 68
                ? product.description.slice(0, 68) + "…"
                : product.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Thumbnails */}
        <div style={{ display: "flex", gap: "7px", overflowX: "auto", paddingBottom: "2px" }}>
          {products.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setCurrent(i)}
              style={{ border: "none", background: "none", padding: 0, cursor: "pointer", flexShrink: 0 }}
              aria-label={`Slide ${i + 1}: ${p.name}`}
            >
              <Thumbnail product={p} color={ACCENTS[i % ACCENTS.length]} active={i === current} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
