import { ObjectAnimation } from './animation';

// Timeline types
export interface TimelineTrack {
  id: string;
  name: string;
  animations: ObjectAnimation[];
}

export interface Timeline {
  tracks: TimelineTrack[];
  totalDuration: number;
  currentTime: number;
  isPlaying: boolean;
}

// Export/Import types
export interface AnimationData {
  slides: import('./slide').Slide[];
  timeline: Timeline;
  version: string;
}
