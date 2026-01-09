"use client";

import { motion } from "framer-motion";
import { AnimationConfig } from "@/types";
import { easingToMotion } from "@/utils/easing";

interface SpinProps {
  children: React.ReactNode;
  config: AnimationConfig;
  direction?: "clockwise" | "counterclockwise";
  style?: React.CSSProperties;
}

export const Spin: React.FC<SpinProps> = ({
  children,
  config,
  direction = "clockwise",
  style = {},
}) => {
  const rotationValue = direction === "clockwise" ? 360 : -360;

  return (
    <motion.div
      initial={{
        opacity: 0,
        rotate: 0,
      }}
      animate={{
        opacity: 1,
        rotate: rotationValue,
      }}
      transition={{
        duration: config.duration / 1000,
        delay: config.delay / 1000,
        ease: easingToMotion(config.easing),
        repeat: config.repeat === -1 ? Infinity : 0,
        repeatType: config.direction === "alternate" ? "reverse" : "loop",
      }}
      style={{
        ...style,
        transformOrigin: "center center",
      }}>
      {children}
    </motion.div>
  );
};
