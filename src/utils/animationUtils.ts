import { AnimationConfig, TransitionConfig, AnimationType, TransitionType } from '@/types';
import { getEasingFunction } from './easing';

// Animation presets for common effects
export const animationPresets: Record<AnimationType, AnimationConfig> = {
  fadeIn: {
    type: 'fadeIn',
    duration: 500,
    delay: 0,
    easing: 'easeOut',
  },
  fadeOut: {
    type: 'fadeOut',
    duration: 500,
    delay: 0,
    easing: 'easeIn',
  },
  flyIn: {
    type: 'flyIn',
    duration: 600,
    delay: 0,
    easing: 'easeOutCubic',
  },
  flyOut: {
    type: 'flyOut',
    duration: 600,
    delay: 0,
    easing: 'easeInCubic',
  },
  zoomIn: {
    type: 'zoomIn',
    duration: 400,
    delay: 0,
    easing: 'easeOutBack',
  },
  zoomOut: {
    type: 'zoomOut',
    duration: 400,
    delay: 0,
    easing: 'easeInBack',
  },
  slideInLeft: {
    type: 'slideInLeft',
    duration: 500,
    delay: 0,
    easing: 'easeOutCubic',
  },
  slideInRight: {
    type: 'slideInRight',
    duration: 500,
    delay: 0,
    easing: 'easeOutCubic',
  },
  slideInUp: {
    type: 'slideInUp',
    duration: 500,
    delay: 0,
    easing: 'easeOutCubic',
  },
  slideInDown: {
    type: 'slideInDown',
    duration: 500,
    delay: 0,
    easing: 'easeOutCubic',
  },
  slideOutLeft: {
    type: 'slideOutLeft',
    duration: 500,
    delay: 0,
    easing: 'easeInCubic',
  },
  slideOutRight: {
    type: 'slideOutRight',
    duration: 500,
    delay: 0,
    easing: 'easeInCubic',
  },
  slideOutUp: {
    type: 'slideOutUp',
    duration: 500,
    delay: 0,
    easing: 'easeInCubic',
  },
  slideOutDown: {
    type: 'slideOutDown',
    duration: 500,
    delay: 0,
    easing: 'easeInCubic',
  },
  bounceIn: {
    type: 'bounceIn',
    duration: 800,
    delay: 0,
    easing: 'easeOutBounce',
  },
  bounceOut: {
    type: 'bounceOut',
    duration: 800,
    delay: 0,
    easing: 'easeInBounce',
  },
  spin: {
    type: 'spin',
    duration: 1000,
    delay: 0,
    easing: 'linear',
    repeat: -1,
  },
  pulse: {
    type: 'pulse',
    duration: 1000,
    delay: 0,
    easing: 'easeInOut',
    repeat: -1,
  },
  typewriter: {
    type: 'typewriter',
    duration: 2000,
    delay: 0,
    easing: 'linear',
  },
  shake: {
    type: 'shake',
    duration: 1000,
    delay: 0,
    easing: 'linear',
  },
  elastic: {
    type: 'elastic',
    duration: 1000,
    delay: 0,
    easing: 'easeOutElastic',
  },
  jello: {
    type: 'jello',
    duration: 1000,
    delay: 0,
    easing: 'easeOutElastic',
  },
  swing: {
    type: 'swing',
    duration: 1000,
    delay: 0,
    easing: 'easeOutCubic',
  },
};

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

// Get animation preset by type
export const getAnimationPreset = (type: AnimationType): AnimationConfig => {
  return animationPresets[type] || animationPresets.fadeIn;
};

// Get transition preset by type
export const getTransitionPreset = (type: TransitionType): TransitionConfig => {
  return transitionPresets[type] || transitionPresets.fade;
};

// Calculate staggered animation delays
export const calculateStaggerDelays = (
  count: number,
  baseDelay: number,
  staggerAmount: number
): number[] => {
  const delays: number[] = [];
  for (let i = 0; i < count; i++) {
    delays.push(baseDelay + (i * staggerAmount));
  }
  return delays;
};

// Generate unique ID
export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

// Deep clone animation config
export const cloneAnimationConfig = (config: AnimationConfig): AnimationConfig => {
  return {
    ...config,
    stagger: config.stagger,
    repeat: config.repeat,
    direction: config.direction,
  };
};

// Validate animation config
export const validateAnimationConfig = (config: AnimationConfig): boolean => {
  return (
    config.duration > 0 &&
    config.delay >= 0 &&
    typeof config.easing === 'string'
  );
};

// Calculate animation end time
export const getAnimationEndTime = (startTime: number, config: AnimationConfig): number => {
  const repeats = config.repeat || 1;
  return startTime + config.delay + (config.duration * repeats);
};
