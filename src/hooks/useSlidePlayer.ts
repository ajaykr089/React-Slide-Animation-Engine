import { useCallback, useEffect, useRef } from 'react';
import { usePlayerStore } from '@/store/playerStore';
import { Slide } from '@/types';

export const useSlidePlayer = (slides: Slide[]) => {
  const {
    currentSlideIndex,
    isPlaying,
    isAutoPlay,
    direction,
    setCurrentSlide,
    nextSlide,
    previousSlide,
    goToSlide,
    setPlaying,
    setAutoPlay,
    setDirection,
    totalSlides,
  } = usePlayerStore();

  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);
  const keyboardHandlerRef = useRef<(e: KeyboardEvent) => void>();
  const touchHandlerRef = useRef<{
    startX: number;
    startY: number;
    handleTouchStart: (e: TouchEvent) => void;
    handleTouchEnd: (e: TouchEvent) => void;
  }>();

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying && isAutoPlay && slides.length > 0) {
      const currentSlide = slides[currentSlideIndex];
      const delay = currentSlide?.duration || 3000;

      autoPlayTimerRef.current = setTimeout(() => {
        if (currentSlideIndex < slides.length - 1) {
          nextSlide();
        } else {
          // End of presentation
          setPlaying(false);
        }
      }, delay);
    }

    return () => {
      if (autoPlayTimerRef.current) {
        clearTimeout(autoPlayTimerRef.current);
      }
    };
  }, [isPlaying, isAutoPlay, currentSlideIndex, slides, nextSlide, setPlaying]);

  // Keyboard navigation
  useEffect(() => {
    keyboardHandlerRef.current = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          previousSlide();
          break;
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ': // Spacebar
          e.preventDefault();
          nextSlide();
          break;
        case 'Home':
          e.preventDefault();
          goToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          goToSlide(slides.length - 1);
          break;
        case 'Escape':
          // Could be used to exit full-screen or pause
          setPlaying(false);
          break;
      }
    };

    document.addEventListener('keydown', keyboardHandlerRef.current);

    return () => {
      if (keyboardHandlerRef.current) {
        document.removeEventListener('keydown', keyboardHandlerRef.current);
      }
    };
  }, [nextSlide, previousSlide, goToSlide, setPlaying]);

  // Touch/swipe navigation
  useEffect(() => {
    let startX = 0;
    let startY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!startX || !startY) return;

      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;

      const diffX = startX - endX;
      const diffY = startY - endY;

      // Minimum swipe distance (50px)
      const minSwipeDistance = 50;

      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > minSwipeDistance) {
        if (diffX > 0) {
          // Swipe left - next slide
          nextSlide();
        } else {
          // Swipe right - previous slide
          previousSlide();
        }
      }
    };

    document.addEventListener('touchstart', handleTouchStart);
    document.addEventListener('touchend', handleTouchEnd);

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [nextSlide, previousSlide]);

  // Navigation controls
  const goToNext = useCallback(() => {
    setDirection('forward');
    nextSlide();
  }, [nextSlide, setDirection]);

  const goToPrevious = useCallback(() => {
    setDirection('backward');
    previousSlide();
  }, [previousSlide, setDirection]);

  const goToSpecificSlide = useCallback((index: number) => {
    setDirection(index > currentSlideIndex ? 'forward' : 'backward');
    goToSlide(index);
  }, [currentSlideIndex, goToSlide, setDirection]);

  // Playback controls
  const play = useCallback(() => {
    setPlaying(true);
  }, [setPlaying]);

  const pause = useCallback(() => {
    setPlaying(false);
  }, [setPlaying]);

  const togglePlayPause = useCallback(() => {
    setPlaying(!isPlaying);
  }, [isPlaying, setPlaying]);

  const stop = useCallback(() => {
    setPlaying(false);
    setCurrentSlide(0);
  }, [setPlaying, setCurrentSlide]);

  const toggleAutoPlay = useCallback(() => {
    setAutoPlay(!isAutoPlay);
  }, [isAutoPlay, setAutoPlay]);

  // Utility functions
  const hasNext = currentSlideIndex < slides.length - 1;
  const hasPrevious = currentSlideIndex > 0;
  const progress = slides.length > 0 ? ((currentSlideIndex + 1) / slides.length) * 100 : 0;
  const currentSlide = slides[currentSlideIndex];

  return {
    // State
    currentSlideIndex,
    currentSlide,
    isPlaying,
    isAutoPlay,
    direction,
    totalSlides: slides.length,

    // Navigation
    goToNext,
    goToPrevious,
    goToSpecificSlide,

    // Playback
    play,
    pause,
    togglePlayPause,
    stop,
    toggleAutoPlay,

    // Utilities
    hasNext,
    hasPrevious,
    progress,

    // Computed
    isFirstSlide: currentSlideIndex === 0,
    isLastSlide: currentSlideIndex === slides.length - 1,
    slideNumber: currentSlideIndex + 1,
  };
};
