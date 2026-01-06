'use client';

import { motion } from 'framer-motion';
import { TransitionConfig } from '@/types';
import { easingToMotion } from '@/utils/easing';

interface SlideTransitionProps {
  children: React.ReactNode;
  config: TransitionConfig;
  direction?: 'forward' | 'backward';
}

export const SlideTransition: React.FC<SlideTransitionProps> = ({
  children,
  config,
  direction = 'forward',
}) => {
  const isForward = direction === 'forward';

  // Determine slide direction based on config type
  const getSlideDirection = () => {
    switch (config.type) {
      case 'slideLeft':
        return isForward ? { x: -100 } : { x: 100 };
      case 'slideRight':
        return isForward ? { x: 100 } : { x: -100 };
      case 'slideUp':
        return isForward ? { y: -100 } : { y: 100 };
      case 'slideDown':
        return isForward ? { y: 100 } : { y: -100 };
      default:
        return { x: isForward ? -100 : 100 };
    }
  };

  const slideDirection = getSlideDirection();

  return (
    <motion.div
      initial={{
        ...slideDirection,
        opacity: 0,
      }}
      animate={{
        x: 0,
        y: 0,
        opacity: 1,
      }}
      exit={{
        ...slideDirection,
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
