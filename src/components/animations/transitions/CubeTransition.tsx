'use client';

import { motion } from 'framer-motion';
import { TransitionConfig } from '@/types';
import { easingToMotion } from '@/utils/easing';

interface CubeTransitionProps {
  children: React.ReactNode;
  config: TransitionConfig;
  direction?: 'forward' | 'backward';
}

export const CubeTransition: React.FC<CubeTransitionProps> = ({
  children,
  config,
  direction = 'forward',
}) => {
  const isForward = direction === 'forward';

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        perspective: '1000px',
        position: 'relative',
      }}
    >
      <motion.div
        initial={{
          rotateY: isForward ? -90 : 90,
          opacity: 0,
        }}
        animate={{
          rotateY: 0,
          opacity: 1,
        }}
        exit={{
          rotateY: isForward ? 90 : -90,
          opacity: 0,
        }}
        transition={{
          duration: config.duration / 1000,
          delay: config.delay / 1000,
          ease: easingToMotion(config.easing),
        }}
        style={{
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          position: 'absolute',
          backfaceVisibility: 'hidden',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
