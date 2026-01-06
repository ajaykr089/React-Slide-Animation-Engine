import { TransitionConfig, ObjectAnimation } from './animation';

// Slide object types
export interface SlideObject {
  id: string;
  type: 'text' | 'image' | 'shape' | 'component';
  content: any; // content depends on type
  position: { x: number; y: number };
  size: { width: number; height: number };
  style?: Record<string, any>;
  animations: ObjectAnimation[];
}

// Slide configuration
export interface Slide {
  id: string;
  objects: SlideObject[];
  transition: TransitionConfig;
  duration: number; // total slide duration
}

// Player types
export interface PlayerState {
  currentSlideIndex: number;
  isPlaying: boolean;
  isAutoPlay: boolean;
  direction: 'forward' | 'backward';
}
