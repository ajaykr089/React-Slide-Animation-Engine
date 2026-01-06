// Transition definitions and presets
import { TransitionConfig, TransitionType } from '@/types';

// Transition component imports
export { FadeTransition } from '@/components/animations/transitions/FadeTransition';
export { SlideTransition } from '@/components/animations/transitions/SlideTransition';
export { ZoomTransition } from '@/components/animations/transitions/ZoomTransition';
export { PushTransition } from '@/components/animations/transitions/PushTransition';
export { FlipTransition } from '@/components/animations/transitions/FlipTransition';
export { CubeTransition } from '@/components/animations/transitions/CubeTransition';

// Transition presets
export const transitionPresets: Record<TransitionType, TransitionConfig> = {
  fade: {
    type: 'fade',
    duration: 500,
    delay: 0,
    easing: 'easeInOut',
  },
  slideLeft: {
    type: 'slideLeft',
    duration: 600,
    delay: 0,
    easing: 'easeInOutCubic',
  },
  slideRight: {
    type: 'slideRight',
    duration: 600,
    delay: 0,
    easing: 'easeInOutCubic',
  },
  slideUp: {
    type: 'slideUp',
    duration: 600,
    delay: 0,
    easing: 'easeInOutCubic',
  },
  slideDown: {
    type: 'slideDown',
    duration: 600,
    delay: 0,
    easing: 'easeInOutCubic',
  },
  zoom: {
    type: 'zoom',
    duration: 500,
    delay: 0,
    easing: 'easeInOutBack',
  },
  push: {
    type: 'push',
    duration: 600,
    delay: 0,
    easing: 'easeInOutCubic',
  },
  flip: {
    type: 'flip',
    duration: 700,
    delay: 0,
    easing: 'easeInOutCubic',
  },
  cube: {
    type: 'cube',
    duration: 800,
    delay: 0,
    easing: 'easeInOutCubic',
  },
};

// Get transition preset by type
export const getTransitionPreset = (type: TransitionType): TransitionConfig => {
  return transitionPresets[type] || transitionPresets.fade;
};

// Transition component mapping
export const transitionComponents = {
  fade: 'FadeTransition',
  slideLeft: 'SlideTransition',
  slideRight: 'SlideTransition',
  slideUp: 'SlideTransition',
  slideDown: 'SlideTransition',
  zoom: 'ZoomTransition',
  push: 'PushTransition',
  flip: 'FlipTransition',
  cube: 'CubeTransition',
} as const;
