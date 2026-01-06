'use client';

import { motion } from 'framer-motion';
import { AnimationConfig } from '@/types';
import { easingToMotion } from '@/utils/easing';

interface ShakeProps {
  children: React.ReactNode;
  config: AnimationConfig;
  intensity?: number; // Shake intensity multiplier (default: 10)
  style?: React.CSSProperties;
}

export const Shake: React.FC<ShakeProps> = ({
  children,
  config,
  intensity = 10,
  style = {},
}) => {
  return (
    <motion.div
      initial={{
        x: 0,
      }}
      animate={{
        x: [
          0,
          -intensity,
          intensity,
          -intensity,
          intensity,
          -intensity,
          intensity,
          -intensity,
          intensity,
          0,
        ],
      }}
      transition={{
        duration: config.duration / 1000,
        delay: config.delay / 1000,
        ease: easingToMotion(config.easing),
        repeat: config.repeat || 0,
        repeatType: config.direction === 'alternate' ? 'reverse' : 'loop',
        times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
      }}
      style={style}
    >
      {children}
    </motion.div>
  );
};
