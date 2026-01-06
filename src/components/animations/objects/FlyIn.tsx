'use client';

import { motion } from 'framer-motion';
import { AnimationConfig } from '@/types';
import { easingToMotion } from '@/utils/easing';

interface FlyInProps {
  children: React.ReactNode;
  config: AnimationConfig;
  direction?: 'left' | 'right' | 'up' | 'down';
  style?: React.CSSProperties;
}

export const FlyIn: React.FC<FlyInProps> = ({
  children,
  config,
  direction = 'left',
  style = {},
}) => {
  const getInitialPosition = () => {
    switch (direction) {
      case 'left':
        return { x: -100, opacity: 0 };
      case 'right':
        return { x: 100, opacity: 0 };
      case 'up':
        return { y: -100, opacity: 0 };
      case 'down':
        return { y: 100, opacity: 0 };
      default:
        return { x: -100, opacity: 0 };
    }
  };

  return (
    <motion.div
      initial={getInitialPosition()}
      animate={{
        x: 0,
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: config.duration / 1000,
        delay: config.delay / 1000,
        ease: easingToMotion(config.easing),
        repeat: config.repeat || 0,
        repeatType: config.direction === 'alternate' ? 'reverse' : 'loop',
      }}
      style={style}
    >
      {children}
    </motion.div>
  );
};
