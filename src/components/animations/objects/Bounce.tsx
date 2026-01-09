"use client";

import { motion } from "framer-motion";
import { AnimationConfig } from "@/types";
import { easingToMotion } from "@/utils/easing";

interface BounceProps {
  children: React.ReactNode;
  config: AnimationConfig;
  style?: React.CSSProperties;
}

export const Bounce: React.FC<BounceProps> = ({
  children,
  config,
  style = {},
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 0,
        scale: 1,
      }}
      animate={{
        opacity: 1,
        y: [0, -30, 0, -15, 0, -7, 0],
        scale: [1, 1.05, 1, 1.02, 1, 1.01, 1],
      }}
      transition={{
        duration: config.duration / 1000,
        delay: config.delay / 1000,
        ease: easingToMotion(config.easing),
        repeat: config.repeat || 0,
        repeatType: config.direction === "alternate" ? "reverse" : "loop",
        times: [0, 0.2, 0.4, 0.6, 0.8, 0.9, 1],
      }}
      style={style}>
      {children}
    </motion.div>
  );
};
