import { create } from 'zustand';
import { Slide, SlideObject, PlayerState } from '@/types';

interface SlideStore {
  slides: Slide[];
  player: PlayerState;

  // Slide management
  setSlides: (slides: Slide[]) => void;
  addSlide: (slide: Slide) => void;
  updateSlide: (id: string, updates: Partial<Slide>) => void;
  removeSlide: (id: string) => void;
  duplicateSlide: (id: string) => void;

  // Object management
  addObjectToSlide: (slideId: string, object: SlideObject) => void;
  updateObjectInSlide: (slideId: string, objectId: string, updates: Partial<SlideObject>) => void;
  removeObjectFromSlide: (slideId: string, objectId: string) => void;

  // Player controls
  setCurrentSlide: (index: number) => void;
  nextSlide: () => void;
  previousSlide: () => void;
  goToSlide: (index: number) => void;
  setPlaying: (playing: boolean) => void;
  setAutoPlay: (autoPlay: boolean) => void;
  setDirection: (direction: 'forward' | 'backward') => void;

  // Utilities
  getSlideById: (id: string) => Slide | undefined;
  getCurrentSlide: () => Slide | undefined;
  getSlideCount: () => number;
  hasNextSlide: () => boolean;
  hasPreviousSlide: () => boolean;
}

const initialSlides: Slide[] = [];

const initialPlayerState: PlayerState = {
  currentSlideIndex: 0,
  isPlaying: false,
  isAutoPlay: false,
  direction: 'forward',
};

export const useSlideStore = create<SlideStore>((set, get) => ({
  slides: initialSlides,
  player: initialPlayerState,

  // Slide management
  setSlides: (slides) => set({ slides }),

  addSlide: (slide) => set((state) => ({
    slides: [...state.slides, slide],
  })),

  updateSlide: (id, updates) => set((state) => ({
    slides: state.slides.map(slide =>
      slide.id === id ? { ...slide, ...updates } : slide
    ),
  })),

  removeSlide: (id) => set((state) => ({
    slides: state.slides.filter(slide => slide.id !== id),
  })),

  duplicateSlide: (id) => set((state) => {
    const slide = state.slides.find(s => s.id === id);
    if (!slide) return state;

    const newSlide: Slide = {
      ...slide,
      id: `slide-${Date.now()}`,
      objects: slide.objects.map(obj => ({
        ...obj,
        id: `obj-${Date.now()}-${Math.random()}`,
        animations: obj.animations.map(anim => ({
          ...anim,
          id: `anim-${Date.now()}-${Math.random()}`,
        })),
      })),
    };

    return {
      slides: [...state.slides, newSlide],
    };
  }),

  // Object management
  addObjectToSlide: (slideId, object) => set((state) => ({
    slides: state.slides.map(slide =>
      slide.id === slideId
        ? { ...slide, objects: [...slide.objects, object] }
        : slide
    ),
  })),

  updateObjectInSlide: (slideId, objectId, updates) => set((state) => ({
    slides: state.slides.map(slide =>
      slide.id === slideId
        ? {
            ...slide,
            objects: slide.objects.map(obj =>
              obj.id === objectId ? { ...obj, ...updates } : obj
            )
          }
        : slide
    ),
  })),

  removeObjectFromSlide: (slideId, objectId) => set((state) => ({
    slides: state.slides.map(slide =>
      slide.id === slideId
        ? {
            ...slide,
            objects: slide.objects.filter(obj => obj.id !== objectId)
          }
        : slide
    ),
  })),

  // Player controls
  setCurrentSlide: (index) => set((state) => ({
    player: { ...state.player, currentSlideIndex: index },
  })),

  nextSlide: () => set((state) => ({
    player: {
      ...state.player,
      currentSlideIndex: Math.min(state.player.currentSlideIndex + 1, state.slides.length - 1),
      direction: 'forward',
    },
  })),

  previousSlide: () => set((state) => ({
    player: {
      ...state.player,
      currentSlideIndex: Math.max(state.player.currentSlideIndex - 1, 0),
      direction: 'backward',
    },
  })),

  goToSlide: (index) => set((state) => ({
    player: {
      ...state.player,
      currentSlideIndex: Math.max(0, Math.min(index, state.slides.length - 1)),
      direction: index > state.player.currentSlideIndex ? 'forward' : 'backward',
    },
  })),

  setPlaying: (playing) => set((state) => ({
    player: { ...state.player, isPlaying: playing },
  })),

  setAutoPlay: (autoPlay) => set((state) => ({
    player: { ...state.player, isAutoPlay: autoPlay },
  })),

  setDirection: (direction) => set((state) => ({
    player: { ...state.player, direction },
  })),

  // Utilities
  getSlideById: (id) => {
    return get().slides.find(slide => slide.id === id);
  },

  getCurrentSlide: () => {
    const state = get();
    return state.slides[state.player.currentSlideIndex];
  },

  getSlideCount: () => {
    return get().slides.length;
  },

  hasNextSlide: () => {
    const state = get();
    return state.player.currentSlideIndex < state.slides.length - 1;
  },

  hasPreviousSlide: () => {
    const state = get();
    return state.player.currentSlideIndex > 0;
  },
}));
