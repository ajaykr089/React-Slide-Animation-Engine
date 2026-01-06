'use client';

import { motion } from 'framer-motion';
import { TransitionConfig } from '@/types';
import { easingToMotion } from '@/utils/easing';

interface PushTransitionProps {
  children: React.ReactNode;
  config: TransitionConfig;
  direction?: 'forward' | 'backward';
}

export const PushTransition: React.FC<PushTransitionProps> = ({
  children,
  config,
  direction = 'forward',
}) => {
  const isForward = direction === 'forward';

  // Determine push direction based on config type
  const getPushDirection = () => {
    switch (config.type) {
      case 'push':
        return { x: isForward ? '100%' : '-100%' };
      default:
        return { x: isForward ? '100%' : '-100%' };
    }
  };

  const pushDirection = getPushDirection();

  return (
    <motion.div
      initial={{
        x: isForward ? '100%' : '-100%',
        opacity: 0,
      }}
      animate={{
        x: 0,
        opacity: 1,
      }}
      exit={{
        x: isForward ? '-100%' : '100%',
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
      }}
    >
      {children}
    </motion.div>
  );
};
