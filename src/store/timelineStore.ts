import { create } from 'zustand';
import { Timeline, TimelineTrack, ObjectAnimation } from '@/types';

interface TimelineStore {
  timeline: Timeline;

  // Actions
  updateTimeline: (updates: Partial<Timeline>) => void;
  addTrack: (name: string) => void;
  removeTrack: (trackId: string) => void;
  updateTrack: (trackId: string, updates: Partial<TimelineTrack>) => void;
  addAnimationToTrack: (trackId: string, animation: ObjectAnimation) => void;
  removeAnimationFromTrack: (trackId: string, animationId: string) => void;

  // Timeline controls
  play: () => void;
  pause: () => void;
  stop: () => void;
  seekTo: (time: number) => void;

  // Utilities
  getTrackById: (trackId: string) => TimelineTrack | undefined;
  getAnimationsAtTime: (time: number) => ObjectAnimation[];
}

const initialTimeline: Timeline = {
  tracks: [
    {
      id: 'track-1',
      name: 'Main Content',
      animations: [],
    },
  ],
  totalDuration: 10000,
  currentTime: 0,
  isPlaying: false,
};

export const useTimelineStore = create<TimelineStore>((set, get) => ({
  timeline: initialTimeline,

  updateTimeline: (updates) => set((state) => ({
    timeline: { ...state.timeline, ...updates },
  })),

  addTrack: (name) => set((state) => ({
    timeline: {
      ...state.timeline,
      tracks: [
        ...state.timeline.tracks,
        {
          id: `track-${Date.now()}`,
          name,
          animations: [],
        },
      ],
    },
  })),

  removeTrack: (trackId) => set((state) => ({
    timeline: {
      ...state.timeline,
      tracks: state.timeline.tracks.filter(track => track.id !== trackId),
    },
  })),

  updateTrack: (trackId, updates) => set((state) => ({
    timeline: {
      ...state.timeline,
      tracks: state.timeline.tracks.map(track =>
        track.id === trackId ? { ...track, ...updates } : track
      ),
    },
  })),

  addAnimationToTrack: (trackId, animation) => set((state) => ({
    timeline: {
      ...state.timeline,
      tracks: state.timeline.tracks.map(track =>
        track.id === trackId
          ? { ...track, animations: [...track.animations, animation] }
          : track
      ),
    },
  })),

  removeAnimationFromTrack: (trackId, animationId) => set((state) => ({
    timeline: {
      ...state.timeline,
      tracks: state.timeline.tracks.map(track =>
        track.id === trackId
          ? {
              ...track,
              animations: track.animations.filter(anim => anim.id !== animationId)
            }
          : track
      ),
    },
  })),

  play: () => set((state) => ({
    timeline: { ...state.timeline, isPlaying: true },
  })),

  pause: () => set((state) => ({
    timeline: { ...state.timeline, isPlaying: false },
  })),

  stop: () => set((state) => ({
    timeline: { ...state.timeline, isPlaying: false, currentTime: 0 },
  })),

  seekTo: (time) => set((state) => ({
    timeline: {
      ...state.timeline,
      currentTime: Math.max(0, Math.min(time, state.timeline.totalDuration))
    },
  })),

  getTrackById: (trackId) => {
    return get().timeline.tracks.find(track => track.id === trackId);
  },

  getAnimationsAtTime: (time) => {
    const timeline = get().timeline;
    const activeAnimations: ObjectAnimation[] = [];

    timeline.tracks.forEach(track => {
      track.animations.forEach(animation => {
        const startTime = animation.startTime;
        const duration = animation.animation.delay + animation.animation.duration;
        const repeats = animation.animation.repeat || 1;

        for (let i = 0; i < repeats; i++) {
          const repeatStartTime = startTime + (i * duration);
          const repeatEndTime = repeatStartTime + duration;

          if (time >= repeatStartTime && time <= repeatEndTime) {
            activeAnimations.push(animation);
            break;
          }
        }
      });
    });

    return activeAnimations;
  },
}));
