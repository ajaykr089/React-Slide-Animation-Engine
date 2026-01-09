"use client";

import { motion } from "framer-motion";
import { AnimationConfig } from "@/types";
import { easingToMotion } from "@/utils/easing";

interface PulseProps {
  children: React.ReactNode;
  config: AnimationConfig;
  intensity?: number; // Scale multiplier (default: 1.1)
  style?: React.CSSProperties;
}

export const Pulse: React.FC<PulseProps> = ({
  children,
  config,
  intensity = 1.1,
  style = {},
}) => {
  const repeatCount =
    typeof config.repeat === "number"
      ? config.repeat === -1
        ? Infinity
        : config.repeat
      : Infinity;

  return (
    <motion.div
      initial={{
        scale: 1,
        opacity: 0,
      }}
      animate={{
        scale: [1, intensity, 1],
        opacity: 1,
      }}
      transition={{
        duration: config.duration / 1000,
        delay: config.delay / 1000,
        ease: easingToMotion(config.easing),
        repeat: repeatCount,
        repeatType: config.direction === "alternate" ? "reverse" : "loop",
        times: [0, 0.5, 1],
      }}
      style={{
        ...style,
        transformOrigin: "center center",
      }}>
      {children}
    </motion.div>
  );
};
