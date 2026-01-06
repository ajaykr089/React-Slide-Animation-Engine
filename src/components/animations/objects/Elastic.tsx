'use client';

import { motion } from 'framer-motion';
import { AnimationConfig } from '@/types';
import { easingToMotion } from '@/utils/easing';

interface ElasticProps {
  children: React.ReactNode;
  config: AnimationConfig;
  style?: React.CSSProperties;
}

export const Elastic: React.FC<ElasticProps> = ({
  children,
  config,
  style = {},
}) => {
  return (
    <motion.div
      initial={{
        scale: 0,
      }}
      animate={{
        scale: [
          0,
          1.5,
          0.8,
          1.2,
          0.9,
          1.1,
          0.95,
          1.05,
          0.98,
          1.02,
          0.99,
          1.01,
          1,
        ],
      }}
      transition={{
        duration: config.duration / 1000,
        delay: config.delay / 1000,
        ease: easingToMotion(config.easing),
        repeat: config.repeat || 0,
        repeatType: config.direction === 'alternate' ? 'reverse' : 'loop',
        times: [
          0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.85, 0.9, 1,
        ],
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
