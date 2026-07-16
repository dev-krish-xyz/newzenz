"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Product } from "@/types/product";
import { productOrderLink } from "@/lib/whatsapp";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const [hovered, setHovered] = useState(false);
  const img = product.images[0];

  return (
    <div
      className="relative overflow-hidden"
      style={{
        backgroundColor: "#FFFFFF",
        border: "1px solid #EEEBE6",
        borderRadius: "14px",
        boxShadow: hovered
          ? "0 8px 24px rgba(0,0,0,0.1)"
          : "0 1px 4px rgba(0,0,0,0.06)",
        transition: "box-shadow 0.2s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Featured badge */}
      {product.featured && (
        <div
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            zIndex: 10,
            backgroundColor: "#E85D26",
            color: "#FFFFFF",
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            padding: "3px 10px",
            borderRadius: "100px",
          }}
        >
          Featured
        </div>
      )}

      {/* Image */}
      <div
        className="relative w-full"
        style={{ aspectRatio: "4 / 5", borderRadius: "14px 14px 0 0", overflow: "hidden" }}
      >
        <motion.div
          className="absolute inset-0"
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          {img.url === "/placeholder.svg" ? (
            <div
              className="w-full h-full flex flex-col items-center justify-center gap-3"
              style={{ backgroundColor: "#F5F2EE" }}
            >
              {/* Isometric cube placeholder */}
              <svg width="64" height="56" viewBox="0 0 64 56" fill="none" aria-hidden="true">
                <path d="M32 4L56 17L32 30L8 17L32 4Z" fill="rgba(232,93,38,0.15)" stroke="#E85D26" strokeWidth="1.25" />
                <path d="M56 17V39L32 52V30L56 17Z" fill="rgba(232,93,38,0.1)" stroke="#E85D26" strokeWidth="1.25" />
                <path d="M8 17L32 30V52L8 39V17Z" fill="rgba(232,93,38,0.07)" stroke="#E85D26" strokeWidth="1.25" />
              </svg>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "10px",
                  color: "#BBBBBB",
                  letterSpacing: "0.08em",
                }}
              >
                {product.category.toUpperCase()}
              </span>
            </div>
          ) : (
            <Image
              src={img.url}
              alt={img.alt}
              fill
              className="object-cover"
              sizes="(max-width:640px) 50vw, 25vw"
            />
          )}
        </motion.div>

        {/* Hover CTA overlay */}
        <motion.div
          className="absolute inset-x-0 bottom-0 flex items-end justify-center pb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.15 }}
        >
          <a
            href={productOrderLink(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              backgroundColor: "#E85D26",
              color: "#FFFFFF",
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              fontWeight: 600,
              padding: "10px 20px",
              borderRadius: "8px",
              textDecoration: "none",
              boxShadow: "0 4px 12px rgba(232,93,38,0.4)",
            }}
          >
            Order on WhatsApp →
          </a>
        </motion.div>
      </div>

      {/* Info */}
      <div style={{ padding: "16px 18px 18px" }}>
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            color: "#E85D26",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: "5px",
          }}
        >
          {product.category}
        </p>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "17px",
            fontWeight: 600,
            color: "#111111",
            marginBottom: "10px",
            lineHeight: 1.25,
          }}
        >
          {product.name}
        </h3>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "#999999",
              lineHeight: 1.6,
            }}
          >
            <div>{product.material}</div>
            <div>{product.dimensions}</div>
          </div>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "18px",
              fontWeight: 700,
              color: "#E85D26",
            }}
          >
            ₹{product.price.toLocaleString("en-IN")}
          </span>
        </div>
      </div>
    </div>
  );
}
