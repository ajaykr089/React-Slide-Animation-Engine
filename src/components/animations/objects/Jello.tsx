'use client';

import { motion } from 'framer-motion';
import { AnimationConfig } from '@/types';
import { easingToMotion } from '@/utils/easing';

interface JelloProps {
  children: React.ReactNode;
  config: AnimationConfig;
  style?: React.CSSProperties;
}

export const Jello: React.FC<JelloProps> = ({
  children,
  config,
  style = {},
}) => {
  return (
    <motion.div
      initial={{
        skew: 0,
        scale: 1,
      }}
      animate={{
        skew: [0, 0, -12.5, 6.25, -3.125, 1.5625, -0.78125, 0],
        scale: [1, 1.25, 0.75, 1.15, 0.95, 1.05, 1],
      }}
      transition={{
        duration: config.duration / 1000,
        delay: config.delay / 1000,
        ease: easingToMotion(config.easing),
        repeat: config.repeat || 0,
        repeatType: config.direction === 'alternate' ? 'reverse' : 'loop',
        times: [0, 0.11, 0.22, 0.33, 0.44, 0.55, 0.66, 0.77, 1],
      }}
      style={{
        ...style,
        transformOrigin: 'center center',
      }}
    >
      {children}
    </motion.div>
  );
};
