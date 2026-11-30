"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-40 bg-gradient-to-r from-[var(--royal-secondary)] via-[#f0d8a8] to-[var(--royal-primary)] pointer-events-none"
      aria-hidden="true"
    />
  );
}
