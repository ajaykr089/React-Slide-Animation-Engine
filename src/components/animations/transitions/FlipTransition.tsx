'use client';

import { motion } from 'framer-motion';
import { TransitionConfig } from '@/types';
import { easingToMotion } from '@/utils/easing';

interface FlipTransitionProps {
  children: React.ReactNode;
  config: TransitionConfig;
  direction?: 'forward' | 'backward';
}

export const FlipTransition: React.FC<FlipTransitionProps> = ({
  children,
  config,
  direction = 'forward',
}) => {
  const isForward = direction === 'forward';

  return (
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
        perspective: '1000px',
      }}
    >
      <motion.div
        style={{
          width: '100%',
          height: '100%',
          backfaceVisibility: 'hidden',
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};
