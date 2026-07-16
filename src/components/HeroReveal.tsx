"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function HeroReveal({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const bands = Array.from({ length: 12 });

  if (reduced) {
    return (
      <motion.div
        className="relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className="relative">
      {children}
      <motion.div
        className="absolute inset-0 flex flex-col-reverse pointer-events-none"
        initial={{}}
        animate={{}}
      >
        {bands.map((_, i) => (
          <motion.div
            key={i}
            className="flex-1"
            style={{ backgroundColor: "#F1EFEA", transformOrigin: "bottom" }}
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ delay: i * 0.06, duration: 0.25, ease: "easeOut" }}
          />
        ))}
      </motion.div>
    </div>
  );
}
