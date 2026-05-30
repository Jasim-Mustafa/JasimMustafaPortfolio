"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUpVariants, motionTokens } from "@/lib/animations/motion";

type RevealProps = {
  children: ReactNode;
  delay?: number;
};

export function Reveal({ children, delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUpVariants}
      transition={{
        duration: motionTokens.duration.slow,
        ease: motionTokens.easing.entrance,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}