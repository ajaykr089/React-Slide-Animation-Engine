// Object animation definitions and presets
import { AnimationConfig, AnimationType } from '@/types';

// Object animation component imports
export { FadeIn } from '@/components/animations/objects/FadeIn';
export { FlyIn } from '@/components/animations/objects/FlyIn';
export { ZoomIn } from '@/components/animations/objects/ZoomIn';
export { Bounce } from '@/components/animations/objects/Bounce';
export { Spin } from '@/components/animations/objects/Spin';
export { Pulse } from '@/components/animations/objects/Pulse';
export { Typewriter } from '@/components/animations/objects/Typewriter';

// Animation presets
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

// Get animation preset by type
export const getAnimationPreset = (type: AnimationType): AnimationConfig => {
  return animationPresets[type] || animationPresets.fadeIn;
};

// Object animation component mapping
export const objectAnimationComponents = {
  fadeIn: 'FadeIn',
  fadeOut: 'FadeIn', // Using FadeIn with reverse logic
  flyIn: 'FlyIn',
  flyOut: 'FlyIn', // Using FlyIn with reverse logic
  zoomIn: 'ZoomIn',
  zoomOut: 'ZoomIn', // Using ZoomIn with reverse logic
  slideInLeft: 'FlyIn',
  slideInRight: 'FlyIn',
  slideInUp: 'FlyIn',
  slideInDown: 'FlyIn',
  slideOutLeft: 'FlyIn',
  slideOutRight: 'FlyIn',
  slideOutUp: 'FlyIn',
  slideOutDown: 'FlyIn',
  bounceIn: 'Bounce',
  bounceOut: 'Bounce',
  spin: 'Spin',
  pulse: 'Pulse',
  typewriter: 'Typewriter',
} as const;

// Categories for organization
export const animationCategories = {
  entrance: ['fadeIn', 'flyIn', 'zoomIn', 'slideInLeft', 'slideInRight', 'slideInUp', 'slideInDown', 'bounceIn'] as AnimationType[],
  exit: ['fadeOut', 'flyOut', 'zoomOut', 'slideOutLeft', 'slideOutRight', 'slideOutUp', 'slideOutDown', 'bounceOut'] as AnimationType[],
  emphasis: ['spin', 'pulse', 'bounceIn'] as AnimationType[],
  special: ['typewriter'] as AnimationType[],
} as const;
