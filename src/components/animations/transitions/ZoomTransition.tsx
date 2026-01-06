'use client';

import { motion } from 'framer-motion';
import { TransitionConfig } from '@/types';
import { easingToMotion } from '@/utils/easing';

interface ZoomTransitionProps {
  children: React.ReactNode;
  config: TransitionConfig;
  direction?: 'forward' | 'backward';
}

export const ZoomTransition: React.FC<ZoomTransitionProps> = ({
  children,
  config,
  direction = 'forward',
}) => {
  const isForward = direction === 'forward';

  return (
    <motion.div
      initial={{
        scale: isForward ? 0.8 : 1.2,
        opacity: 0,
      }}
      animate={{
        scale: 1,
        opacity: 1,
      }}
      exit={{
        scale: isForward ? 1.2 : 0.8,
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
        transformOrigin: 'center center',
      }}
    >
      {children}
    </motion.div>
  );
};
