import { create } from 'zustand';
import { AnimationData, Slide, Timeline, ObjectAnimation } from '@/types';

interface AnimationStore {
  // Current animation data
  data: AnimationData;

  // Actions
  setSlides: (slides: Slide[]) => void;
  addSlide: (slide: Slide) => void;
  updateSlide: (id: string, slide: Partial<Slide>) => void;
  removeSlide: (id: string) => void;

  setTimeline: (timeline: Timeline) => void;
  updateTimeline: (updates: Partial<Timeline>) => void;

  // Object animations
  addObjectAnimation: (slideId: string, objectId: string, animation: ObjectAnimation) => void;
  updateObjectAnimation: (slideId: string, objectId: string, animationId: string, updates: Partial<ObjectAnimation>) => void;
  removeObjectAnimation: (slideId: string, objectId: string, animationId: string) => void;

  // Export/Import
  exportData: () => AnimationData;
  importData: (data: AnimationData) => void;

  // Utility
  reset: () => void;
}

const defaultAnimationData: AnimationData = {
  slides: [],
  timeline: {
    tracks: [],
    totalDuration: 0,
    currentTime: 0,
    isPlaying: false,
  },
  version: '1.0.0',
};

export const useAnimationStore = create<AnimationStore>((set, get) => ({
  data: defaultAnimationData,

  setSlides: (slides) => set((state) => ({
    data: { ...state.data, slides }
  })),

  addSlide: (slide) => set((state) => ({
    data: {
      ...state.data,
      slides: [...state.data.slides, slide]
    }
  })),

  updateSlide: (id, updates) => set((state) => ({
    data: {
      ...state.data,
      slides: state.data.slides.map(slide =>
        slide.id === id ? { ...slide, ...updates } : slide
      )
    }
  })),

  removeSlide: (id) => set((state) => ({
    data: {
      ...state.data,
      slides: state.data.slides.filter(slide => slide.id !== id)
    }
  })),

  setTimeline: (timeline) => set((state) => ({
    data: { ...state.data, timeline }
  })),

  updateTimeline: (updates) => set((state) => ({
    data: {
      ...state.data,
      timeline: { ...state.data.timeline, ...updates }
    }
  })),

  addObjectAnimation: (slideId, objectId, animation) => set((state) => ({
    data: {
      ...state.data,
      slides: state.data.slides.map(slide =>
        slide.id === slideId
          ? {
              ...slide,
              objects: slide.objects.map(obj =>
                obj.id === objectId
                  ? { ...obj, animations: [...obj.animations, animation] }
                  : obj
              )
            }
          : slide
      )
    }
  })),

  updateObjectAnimation: (slideId, objectId, animationId, updates) => set((state) => ({
    data: {
      ...state.data,
      slides: state.data.slides.map(slide =>
        slide.id === slideId
          ? {
              ...slide,
              objects: slide.objects.map(obj =>
                obj.id === objectId
                  ? {
                      ...obj,
                      animations: obj.animations.map(anim =>
                        anim.id === animationId ? { ...anim, ...updates } : anim
                      )
                    }
                  : obj
              )
            }
          : slide
      )
    }
  })),

  removeObjectAnimation: (slideId, objectId, animationId) => set((state) => ({
    data: {
      ...state.data,
      slides: state.data.slides.map(slide =>
        slide.id === slideId
          ? {
              ...slide,
              objects: slide.objects.map(obj =>
                obj.id === objectId
                  ? {
                      ...obj,
                      animations: obj.animations.filter(anim => anim.id !== animationId)
                    }
                  : obj
              )
            }
          : slide
      )
    }
  })),

  exportData: () => get().data,

  importData: (data) => set({ data }),

  reset: () => set({ data: defaultAnimationData }),
}));
