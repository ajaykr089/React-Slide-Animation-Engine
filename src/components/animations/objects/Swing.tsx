"use client";

import { motion } from "framer-motion";
import { AnimationConfig } from "@/types";
import { easingToMotion } from "@/utils/easing";

interface SwingProps {
  children: React.ReactNode;
  config: AnimationConfig;
  angle?: number; // Swing angle in degrees (default: 15)
  style?: React.CSSProperties;
}

export const Swing: React.FC<SwingProps> = ({
  children,
  config,
  angle = 15,
  style = {},
}) => {
  console.log(children, "swing");
  return (
    <motion.div
      initial={{
        rotate: 0,
      }}
      animate={{
        rotate: [
          0,
          -angle,
          angle,
          -angle * 0.8,
          angle * 0.8,
          -angle * 0.6,
          angle * 0.6,
          -angle * 0.4,
          angle * 0.4,
          -angle * 0.2,
          angle * 0.2,
          0,
        ],
      }}
      transition={{
        duration: config.duration / 1000,
        delay: config.delay / 1000,
        ease: easingToMotion(config.easing),
        repeat: config.repeat || 0,
        repeatType: config.direction === "alternate" ? "reverse" : "loop",
        times: [0, 0.08, 0.16, 0.24, 0.32, 0.4, 0.48, 0.56, 0.64, 0.72, 0.8, 1],
      }}
      style={{
        ...style,
        transformOrigin: "top center",
      }}>
      {children}
    </motion.div>
  );
};
