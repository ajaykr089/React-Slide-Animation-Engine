'use client';

import { motion } from 'framer-motion';
import { AnimationConfig } from '@/types';
import { easingToMotion } from '@/utils/easing';

interface ZoomInProps {
  children: React.ReactNode;
  config: AnimationConfig;
  style?: React.CSSProperties;
}

export const ZoomIn: React.FC<ZoomInProps> = ({
  children,
  config,
  style = {},
}) => {
  return (
    <motion.div
      initial={{
        scale: 0.5,
        opacity: 0,
      }}
      animate={{
        scale: 1,
        opacity: 1,
      }}
      transition={{
        duration: config.duration / 1000,
        delay: config.delay / 1000,
        ease: easingToMotion(config.easing),
        repeat: config.repeat || 0,
        repeatType: config.direction === 'alternate' ? 'reverse' : 'loop',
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
