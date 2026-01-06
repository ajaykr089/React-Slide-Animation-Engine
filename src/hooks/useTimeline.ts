import { useCallback, useState } from 'react';
import { useAnimationStore } from '@/store/animationStore';
import { Timeline, ObjectAnimation } from '@/types';

export const useTimeline = () => {
  const { data, updateTimeline } = useAnimationStore();
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);

  // Timeline controls
  const play = useCallback(() => {
    updateTimeline({ isPlaying: true });
  }, [updateTimeline]);

  const pause = useCallback(() => {
    updateTimeline({ isPlaying: false });
  }, [updateTimeline]);

  const stop = useCallback(() => {
    updateTimeline({ isPlaying: false, currentTime: 0 });
  }, [updateTimeline]);

  const seekTo = useCallback((time: number) => {
    updateTimeline({ currentTime: Math.max(0, Math.min(time, data.timeline.totalDuration)) });
  }, [updateTimeline, data.timeline.totalDuration]);

  // Track management
  const addTrack = useCallback((name: string) => {
    const newTrack = {
      id: `track-${Date.now()}`,
      name,
      animations: [],
    };

    updateTimeline({
      tracks: [...data.timeline.tracks, newTrack],
    });
  }, [data.timeline.tracks, updateTimeline]);

  const removeTrack = useCallback((trackId: string) => {
    updateTimeline({
      tracks: data.timeline.tracks.filter(track => track.id !== trackId),
    });
  }, [data.timeline.tracks, updateTimeline]);

  const updateTrack = useCallback((trackId: string, updates: Partial<{ name: string; animations: ObjectAnimation[] }>) => {
    updateTimeline({
      tracks: data.timeline.tracks.map(track =>
        track.id === trackId ? { ...track, ...updates } : track
      ),
    });
  }, [data.timeline.tracks, updateTimeline]);

  // Animation management within tracks
  const addAnimationToTrack = useCallback((trackId: string, animation: ObjectAnimation) => {
    const track = data.timeline.tracks.find(t => t.id === trackId);
    if (!track) return;

    updateTrack(trackId, {
      animations: [...track.animations, animation],
    });
  }, [data.timeline.tracks, updateTrack]);

  const removeAnimationFromTrack = useCallback((trackId: string, animationId: string) => {
    const track = data.timeline.tracks.find(t => t.id === trackId);
    if (!track) return;

    updateTrack(trackId, {
      animations: track.animations.filter(anim => anim.id !== animationId),
    });
  }, [data.timeline.tracks, updateTrack]);

  const moveAnimation = useCallback((
    fromTrackId: string,
    toTrackId: string,
    animationId: string,
    newStartTime: number
  ) => {
    const fromTrack = data.timeline.tracks.find(t => t.id === fromTrackId);
    const toTrack = data.timeline.tracks.find(t => t.id === toTrackId);

    if (!fromTrack || !toTrack) return;

    const animation = fromTrack.animations.find(a => a.id === animationId);
    if (!animation) return;

    // Remove from source track
    updateTrack(fromTrackId, {
      animations: fromTrack.animations.filter(a => a.id !== animationId),
    });

    // Add to destination track
    const updatedAnimation = { ...animation, startTime: newStartTime };
    updateTrack(toTrackId, {
      animations: [...toTrack.animations, updatedAnimation],
    });
  }, [data.timeline.tracks, updateTrack]);

  // Time calculations
  const getTrackDuration = useCallback((trackId: string) => {
    const track = data.timeline.tracks.find(t => t.id === trackId);
    if (!track || track.animations.length === 0) return 0;

    return Math.max(...track.animations.map(anim => {
      const endTime = anim.startTime + anim.animation.delay + anim.animation.duration;
      return anim.animation.repeat ? endTime * (anim.animation.repeat + 1) : endTime;
    }));
  }, [data.timeline.tracks]);

  const updateTotalDuration = useCallback(() => {
    const maxDuration = Math.max(...data.timeline.tracks.map(track => getTrackDuration(track.id)));
    updateTimeline({ totalDuration: Math.max(maxDuration, 1000) });
  }, [data.timeline.tracks, getTrackDuration, updateTimeline]);

  // Utility functions
  const getTrackById = useCallback((trackId: string) => {
    return data.timeline.tracks.find(track => track.id === trackId);
  }, [data.timeline.tracks]);

  const getAnimationsAtTime = useCallback((time: number) => {
    const activeAnimations: ObjectAnimation[] = [];

    data.timeline.tracks.forEach(track => {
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
  }, [data.timeline.tracks]);

  return {
    // Timeline state
    timeline: data.timeline,
    selectedTrackId,

    // Timeline controls
    play,
    pause,
    stop,
    seekTo,

    // Track management
    addTrack,
    removeTrack,
    updateTrack,
    setSelectedTrackId,

    // Animation management
    addAnimationToTrack,
    removeAnimationFromTrack,
    moveAnimation,

    // Utilities
    getTrackById,
    getTrackDuration,
    getAnimationsAtTime,
    updateTotalDuration,

    // Computed values
    totalTracks: data.timeline.tracks.length,
    isPlaying: data.timeline.isPlaying,
    currentTime: data.timeline.currentTime,
    totalDuration: data.timeline.totalDuration,
  };
};
