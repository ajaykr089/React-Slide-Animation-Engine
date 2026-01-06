import { useCallback } from 'react';
import { useAnimationStore } from '@/store/animationStore';
import { Slide, SlideObject, ObjectAnimation } from '@/types';
import { generateId, getAnimationPreset, getTransitionPreset } from '@/utils/animationUtils';

export const useAnimationEngine = () => {
  const {
    data,
    setSlides,
    addSlide,
    updateSlide,
    removeSlide,
    addObjectAnimation,
    updateObjectAnimation,
    removeObjectAnimation,
    exportData,
    importData,
    reset,
  } = useAnimationStore();

  // Slide management
  const createSlide = useCallback((transitionType: string = 'fade') => {
    const slide: Slide = {
      id: generateId(),
      duration: 3000,
      transition: getTransitionPreset(transitionType as any),
      objects: [],
    };
    return slide;
  }, []);

  const duplicateSlide = useCallback((slideId: string) => {
    const slide = data.slides.find(s => s.id === slideId);
    if (!slide) return;

    const newSlide: Slide = {
      ...slide,
      id: generateId(),
      objects: slide.objects.map(obj => ({
        ...obj,
        id: generateId(),
        animations: obj.animations.map(anim => ({
          ...anim,
          id: generateId(),
        })),
      })),
    };

    addSlide(newSlide);
  }, [data.slides, addSlide]);

  // Object management
  const addObjectToSlide = useCallback((
    slideId: string,
    type: 'text' | 'image' | 'shape' | 'component',
    content: any,
    position: { x: number; y: number },
    size: { width: number; height: number }
  ) => {
    const object: SlideObject = {
      id: generateId(),
      type,
      content,
      position,
      size,
      style: {},
      animations: [],
    };

    updateSlide(slideId, {
      objects: [...(data.slides.find(s => s.id === slideId)?.objects || []), object],
    });
  }, [data.slides, updateSlide]);

  // Animation management
  const addAnimationToObject = useCallback((
    slideId: string,
    objectId: string,
    animationType: string,
    startTime: number = 0
  ) => {
    const animation: ObjectAnimation = {
      id: generateId(),
      elementId: objectId,
      animation: getAnimationPreset(animationType as any),
      startTime,
      layer: 1,
    };

    addObjectAnimation(slideId, objectId, animation);
  }, [addObjectAnimation]);

  // Bulk operations
  const applyAnimationToAllObjects = useCallback((
    slideId: string,
    animationType: string,
    staggerDelay: number = 200
  ) => {
    const slide = data.slides.find(s => s.id === slideId);
    if (!slide) return;

    slide.objects.forEach((obj, index) => {
      const animation: ObjectAnimation = {
        id: generateId(),
        elementId: obj.id,
        animation: getAnimationPreset(animationType as any),
        startTime: index * staggerDelay,
        layer: 1,
      };

      addObjectAnimation(slideId, obj.id, animation);
    });
  }, [data.slides, addObjectAnimation]);

  // Utility functions
  const getSlideById = useCallback((slideId: string) => {
    return data.slides.find(s => s.id === slideId);
  }, [data.slides]);

  const getObjectById = useCallback((slideId: string, objectId: string) => {
    const slide = data.slides.find(s => s.id === slideId);
    return slide?.objects.find(o => o.id === objectId);
  }, [data.slides]);

  const getAnimationsForObject = useCallback((slideId: string, objectId: string) => {
    const object = getObjectById(slideId, objectId);
    return object?.animations || [];
  }, [getObjectById]);

  return {
    // Data
    slides: data.slides,
    timeline: data.timeline,

    // Slide operations
    createSlide,
    addSlide,
    updateSlide,
    removeSlide,
    duplicateSlide,

    // Object operations
    addObjectToSlide,

    // Animation operations
    addAnimationToObject,
    updateObjectAnimation,
    removeObjectAnimation,
    applyAnimationToAllObjects,

    // Utility functions
    getSlideById,
    getObjectById,
    getAnimationsForObject,

    // Data management
    exportData,
    importData,
    reset,

    // Computed values
    totalSlides: data.slides.length,
    totalDuration: data.timeline.totalDuration,
  };
};
