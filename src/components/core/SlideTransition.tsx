'use client';

import { TransitionConfig } from '@/types';
import { FadeTransition } from '@/components/animations/transitions/FadeTransition';
import { SlideTransition } from '@/components/animations/transitions/SlideTransition';
import { ZoomTransition } from '@/components/animations/transitions/ZoomTransition';
import { PushTransition } from '@/components/animations/transitions/PushTransition';
import { FlipTransition } from '@/components/animations/transitions/FlipTransition';
import { CubeTransition } from '@/components/animations/transitions/CubeTransition';

interface SlideTransitionProps {
  children: React.ReactNode;
  config: TransitionConfig;
  direction?: 'forward' | 'backward';
}

export const SlideTransitionComponent: React.FC<SlideTransitionProps> = ({
  children,
  config,
  direction = 'forward',
}) => {
  // Route to the appropriate transition component based on type
  switch (config.type) {
    case 'fade':
      return (
        <FadeTransition config={config} direction={direction}>
          {children}
        </FadeTransition>
      );

    case 'slideLeft':
    case 'slideRight':
    case 'slideUp':
    case 'slideDown':
      return (
        <SlideTransition config={config} direction={direction}>
          {children}
        </SlideTransition>
      );

    case 'zoom':
      return (
        <ZoomTransition config={config} direction={direction}>
          {children}
        </ZoomTransition>
      );

    case 'push':
      return (
        <PushTransition config={config} direction={direction}>
          {children}
        </PushTransition>
      );

    case 'flip':
      return (
        <FlipTransition config={config} direction={direction}>
          {children}
        </FlipTransition>
      );

    case 'cube':
      return (
        <CubeTransition config={config} direction={direction}>
          {children}
        </CubeTransition>
      );

    default:
      // Default to fade transition
      return (
        <FadeTransition config={config} direction={direction}>
          {children}
        </FadeTransition>
      );
  }
};
