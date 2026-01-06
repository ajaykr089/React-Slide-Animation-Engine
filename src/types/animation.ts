// Animation-specific types
export type AnimationType =
  | 'fadeIn'
  | 'fadeOut'
  | 'flyIn'
  | 'flyOut'
  | 'zoomIn'
  | 'zoomOut'
  | 'slideInLeft'
  | 'slideInRight'
  | 'slideInUp'
  | 'slideInDown'
  | 'slideOutLeft'
  | 'slideOutRight'
  | 'slideOutUp'
  | 'slideOutDown'
  | 'bounceIn'
  | 'bounceOut'
  | 'spin'
  | 'pulse'
  | 'shake'
  | 'elastic'
  | 'jello'
  | 'swing'
  | 'typewriter'
  | (string & {}); // Allow custom animation types

export type TransitionType =
  | 'fade'
  | 'slideLeft'
  | 'slideRight'
  | 'slideUp'
  | 'slideDown'
  | 'zoom'
  | 'push'
  | 'flip'
  | 'cube';

export type EasingType =
  | 'linear'
  | 'easeIn'
  | 'easeOut'
  | 'easeInOut'
  | 'easeInQuad'
  | 'easeOutQuad'
  | 'easeInOutQuad'
  | 'easeInCubic'
  | 'easeOutCubic'
  | 'easeInOutCubic'
  | 'easeInQuart'
  | 'easeOutQuart'
  | 'easeInOutQuart'
  | 'easeInQuint'
  | 'easeOutQuint'
  | 'easeInOutQuint'
  | 'easeInSine'
  | 'easeOutSine'
  | 'easeInOutSine'
  | 'easeInExpo'
  | 'easeOutExpo'
  | 'easeInOutExpo'
  | 'easeInCirc'
  | 'easeOutCirc'
  | 'easeInOutCirc'
  | 'easeInBack'
  | 'easeOutBack'
  | 'easeInOutBack'
  | 'easeInBounce'
  | 'easeOutBounce'
  | 'easeInOutBounce'
  | (string & {}); // Allow any string for custom cubic-bezier values

// Animation configuration
export interface AnimationConfig {
  type: AnimationType;
  duration: number; // in milliseconds
  delay: number; // in milliseconds
  easing: EasingType;
  stagger?: number; // stagger delay between elements
  repeat?: number; // number of repetitions (-1 for infinite)
  direction?: 'normal' | 'reverse' | 'alternate';
}

// Transition configuration
export interface TransitionConfig {
  type: TransitionType;
  duration: number;
  delay: number;
  easing: EasingType;
  direction?: 'forward' | 'backward';
}

// Object animation (for individual elements)
export interface ObjectAnimation {
  id: string;
  elementId: string; // ID of the element to animate
  animation: AnimationConfig;
  startTime: number; // when to start in the timeline
  layer: number; // z-index layer
}
