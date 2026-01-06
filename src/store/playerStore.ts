import { create } from 'zustand';
import { PlayerState } from '@/types';

interface PlayerStore extends PlayerState {
  // Slides data
  totalSlides: number;

  // Actions
  setCurrentSlide: (index: number) => void;
  nextSlide: () => void;
  previousSlide: () => void;
  goToSlide: (index: number) => void;

  setPlaying: (playing: boolean) => void;
  setAutoPlay: (autoPlay: boolean) => void;
  setDirection: (direction: 'forward' | 'backward') => void;

  // Utility
  reset: () => void;
}

const initialState: PlayerState = {
  currentSlideIndex: 0,
  isPlaying: false,
  isAutoPlay: false,
  direction: 'forward',
};

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  ...initialState,
  totalSlides: 0,

  setCurrentSlide: (index) => set({ currentSlideIndex: index }),

  nextSlide: () => set((state) => ({
    currentSlideIndex: Math.min(state.currentSlideIndex + 1, state.totalSlides - 1),
    direction: 'forward',
  })),

  previousSlide: () => set((state) => ({
    currentSlideIndex: Math.max(state.currentSlideIndex - 1, 0),
    direction: 'backward',
  })),

  goToSlide: (index) => set((state) => ({
    currentSlideIndex: Math.max(0, Math.min(index, state.totalSlides - 1)),
  })),

  setPlaying: (isPlaying) => set({ isPlaying }),

  setAutoPlay: (isAutoPlay) => set({ isAutoPlay }),

  setDirection: (direction) => set({ direction }),

  reset: () => set({ ...initialState }),
}));
