"use client";

import { motion } from "framer-motion";

// ── Isometric cube geometry ──────────────────────────────────
const S = 115; // side length in SVG units
const CX = 240;
const CY = 210;
const RX = S * Math.cos(Math.PI / 6); // ≈ 99.6
const RY = S * 0.5;                    // = 57.5

const A = { x: CX,       y: CY - S       }; // top apex      (240, 95)
const B = { x: CX + RX,  y: CY - S + RY  }; // top-right     (339.6, 152.5)
const C = { x: CX,       y: CY           }; // center-front  (240, 210)
const D = { x: CX - RX,  y: CY - S + RY  }; // top-left      (140.4, 152.5)
const E = { x: B.x,      y: B.y + S      }; // bottom-right  (339.6, 267.5)
const F = { x: CX,       y: CY + S       }; // bottom-front  (240, 325)
const G = { x: D.x,      y: D.y + S      }; // bottom-left   (140.4, 267.5)

// ── Small floating cube (top-right area) ────────────────────
const S2 = 30;
const CX2 = 413, CY2 = 96;
const RX2 = S2 * Math.cos(Math.PI / 6);
const RY2 = S2 * 0.5;
const sm = {
  A: { x: CX2,        y: CY2 - S2        },
  B: { x: CX2 + RX2,  y: CY2 - S2 + RY2  },
  C: { x: CX2,        y: CY2             },
  D: { x: CX2 - RX2,  y: CY2 - S2 + RY2  },
  E: { x: CX2 + RX2,  y: CY2 - S2 + RY2 + S2 },
  F: { x: CX2,        y: CY2 + S2         },
  G: { x: CX2 - RX2,  y: CY2 - S2 + RY2 + S2 },
};

const p = (v: { x: number; y: number }) =>
  `${v.x.toFixed(2)},${v.y.toFixed(2)}`;

// ── Layer animation config ───────────────────────────────────
const N = 9;
const layerTs = Array.from({ length: N }, (_, i) => (i + 1) / (N + 1));
const bottomToTop = [...layerTs].reverse(); // t=0.9 first → t=0.1 last
const BASE = 1.0;
const STAGGER = 0.09;

const fade = (delay: number, duration = 0.35) => ({
  initial: { opacity: 0 } as const,
  animate: { opacity: 1 } as const,
  transition: { delay, duration },
});

export default function HeroGraphic() {
  return (
    <svg
      viewBox="0 0 480 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", display: "block" }}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="nz-hero-dots"
          x="12" y="12" width="24" height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="0" cy="0" r="1.5" fill="#C8C4BB" />
        </pattern>
      </defs>

      {/* Dot grid */}
      <rect x="0" y="0" width="480" height="420" fill="url(#nz-hero-dots)" />

      {/* Corner engineering brackets */}
      {["20,40 20,20 40,20", "440,20 460,20 460,40", "20,380 20,400 40,400", "440,400 460,400 460,380"].map(
        (pts, i) => (
          <motion.polyline
            key={i}
            points={pts}
            stroke="#C0BDB5"
            strokeWidth="1.5"
            strokeLinecap="square"
            {...fade(0.8)}
          />
        )
      )}

      {/* Diamond decoration (bottom-left) */}
      <motion.g {...fade(1.5)}>
        <polygon points="65,330 88,353 65,376 42,353" stroke="#B0ADA5" strokeWidth="1.5" />
        <line x1="65" y1="330" x2="65" y2="376" stroke="#C8C4BB" strokeWidth="0.75" />
        <line x1="42" y1="353" x2="88" y2="353" stroke="#C8C4BB" strokeWidth="0.75" />
      </motion.g>

      {/* Wireframe circle (bottom-right decoration) */}
      <motion.g {...fade(1.55)}>
        <ellipse cx="418" cy="360" rx="28" ry="28" stroke="#B0ADA5" strokeWidth="1.25" />
        <ellipse cx="418" cy="360" rx="28" ry="10" stroke="#C8C4BB" strokeWidth="0.75" />
        <line x1="418" y1="332" x2="418" y2="388" stroke="#C8C4BB" strokeWidth="0.75" />
      </motion.g>

      {/* Small floating isometric cube (top-right) */}
      <motion.g {...fade(1.3)}>
        <polygon
          points={`${p(sm.D)} ${p(sm.C)} ${p(sm.F)} ${p(sm.G)}`}
          fill="#DEDAD4" stroke="#9A9790" strokeWidth="1"
        />
        <polygon
          points={`${p(sm.B)} ${p(sm.C)} ${p(sm.F)} ${p(sm.E)}`}
          fill="#E8E6E0" stroke="#9A9790" strokeWidth="1"
        />
        <polygon
          points={`${p(sm.A)} ${p(sm.B)} ${p(sm.C)} ${p(sm.D)}`}
          fill="#F5F4F1" stroke="#9A9790" strokeWidth="1"
        />
      </motion.g>

      {/* ── Main isometric cube ── */}

      {/* Left face (slightly darker) */}
      <motion.polygon
        points={`${p(D)} ${p(C)} ${p(F)} ${p(G)}`}
        fill="#E8E5DF"
        stroke="#16161A"
        strokeWidth="1.5"
        strokeLinejoin="miter"
        {...fade(0.85)}
      />

      {/* Right face */}
      <motion.polygon
        points={`${p(B)} ${p(C)} ${p(F)} ${p(E)}`}
        fill="#EFEDE8"
        stroke="#16161A"
        strokeWidth="1.5"
        strokeLinejoin="miter"
        {...fade(0.85)}
      />

      {/* Top face (lightest) */}
      <motion.polygon
        points={`${p(A)} ${p(B)} ${p(C)} ${p(D)}`}
        fill="#FAFAF8"
        stroke="#16161A"
        strokeWidth="1.5"
        strokeLinejoin="miter"
        {...fade(0.85)}
      />

      {/* ── Layer lines: right face, bottom → top ── */}
      {bottomToTop.map((t, i) => (
        <motion.line
          key={`r${i}`}
          x1={C.x} y1={C.y + t * S}
          x2={B.x} y2={B.y + t * S}
          stroke="#2546E0"
          strokeWidth="0.75"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: BASE + i * STAGGER, duration: 0.12 }}
        />
      ))}

      {/* ── Layer lines: left face, bottom → top ── */}
      {bottomToTop.map((t, i) => (
        <motion.line
          key={`l${i}`}
          x1={D.x} y1={D.y + t * S}
          x2={C.x} y2={C.y + t * S}
          stroke="#2546E0"
          strokeWidth="0.75"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: BASE + i * STAGGER, duration: 0.12 }}
        />
      ))}

      {/* Progress bar (right of cube, fills bottom → top with layers) */}
      <rect
        x={B.x + 10} y={B.y} width={3} height={S}
        fill="none" stroke="#DAD7CF" strokeWidth="0.75"
      />
      <motion.rect
        x={B.x + 10}
        width={3}
        fill="#2546E0"
        opacity={0.3}
        initial={{ y: E.y, height: 0 }}
        animate={{ y: B.y, height: S }}
        transition={{ delay: BASE, duration: N * STAGGER, ease: "linear" }}
      />

      {/* Print nozzle above cube */}
      <motion.g {...fade(0.88)}>
        {/* nozzle body */}
        <rect
          x={CX - 15} y={A.y - 24} width={30} height={13}
          fill="#16161A" rx="2"
        />
        {/* heating block detail */}
        <rect
          x={CX - 10} y={A.y - 24} width={3} height={13}
          fill="#2546E0" opacity={0.6}
        />
        <rect
          x={CX + 7} y={A.y - 24} width={3} height={13}
          fill="#2546E0" opacity={0.6}
        />
        {/* nozzle tip */}
        <polygon
          points={`${CX - 8},${A.y - 11} ${CX + 8},${A.y - 11} ${CX},${A.y - 2}`}
          fill="#2546E0"
        />
      </motion.g>

      {/* "127 layers" annotation (appears after all layers done) */}
      <motion.g
        {...fade(BASE + N * STAGGER + 0.2, 0.4)}
      >
        <circle cx={B.x + 14} cy={CY} r="2.5" fill="#6B6B68" />
        <line
          x1={B.x + 14} y1={CY}
          x2={B.x + 34} y2={CY}
          stroke="#6B6B68" strokeWidth="0.75"
          strokeDasharray="3 2"
        />
        <text
          x={B.x + 38}
          y={CY + 4}
          style={{ fontFamily: "var(--font-mono)", fontSize: "10px", fill: "#6B6B68" }}
        >
          127 layers
        </text>
      </motion.g>

      {/* Layer height annotation on left */}
      <motion.g {...fade(BASE + N * STAGGER + 0.3, 0.4)}>
        {/* bracket between first two layer lines on D side */}
        {(() => {
          const bx = D.x - 14;
          const y1 = D.y;
          const y2 = D.y + S / (N + 1);
          return (
            <>
              <line x1={bx - 4} y1={y1} x2={bx + 4} y2={y1} stroke="#6B6B68" strokeWidth="0.75" />
              <line x1={bx} y1={y1} x2={bx} y2={y2} stroke="#6B6B68" strokeWidth="0.75" />
              <line x1={bx - 4} y1={y2} x2={bx + 4} y2={y2} stroke="#6B6B68" strokeWidth="0.75" />
              <text
                x={bx - 6}
                y={y1 + (y2 - y1) / 2 + 3}
                textAnchor="end"
                style={{ fontFamily: "var(--font-mono)", fontSize: "9px", fill: "#6B6B68" }}
              >
                0.2mm
              </text>
            </>
          );
        })()}
      </motion.g>

      {/* Material label */}
      <motion.text
        x={458} y={410}
        textAnchor="end"
        style={{ fontFamily: "var(--font-mono)", fontSize: "9px", fill: "#B0ADA5" }}
        {...fade(1.7, 0.4)}
      >
        FDM · PLA
      </motion.text>
    </svg>
  );
}
