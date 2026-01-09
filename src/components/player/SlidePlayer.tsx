"use client";

import { useState, useEffect } from "react";
import { Slide } from "@/types";
import { AnimatedSlide } from "@/components/core/AnimatedSlide";
import { PlayerControls } from "./PlayerControls";

interface SlidePlayerProps {
  slides: Slide[];
  autoPlay?: boolean;
  // autoPlayDelay?: number; // delay between slides in ms
  showControls?: boolean;
  onSlideChange?: (slideIndex: number) => void;
  onComplete?: () => void;
  className?: string;
}

export const SlidePlayer: React.FC<SlidePlayerProps> = ({
  slides,
  autoPlay = false,
  // autoPlayDelay = 3000,
  showControls = true,
  onSlideChange,
  onComplete,
  className = "",
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");

  // Handle auto-play
  useEffect(() => {
    if (!isPlaying) return;
    console.log(slides[currentSlideIndex]?.duration, "slideDuration");
    const slideDuration = slides[currentSlideIndex]?.duration ?? 4000;
    if (!slideDuration) return;

    const timer = setTimeout(() => {
      nextSlide();
    }, slideDuration);

    return () => clearTimeout(timer);
  }, [currentSlideIndex, isPlaying, slides]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowLeft":
        case "ArrowUp":
          event.preventDefault();
          previousSlide();
          break;
        case "ArrowRight":
        case "ArrowDown":
        case " ": // Spacebar
          event.preventDefault();
          nextSlide();
          break;
        case "Home":
          event.preventDefault();
          goToSlide(0);
          break;
        case "End":
          event.preventDefault();
          goToSlide(slides.length - 1);
          break;
      }
    };

    if (showControls) {
      window.addEventListener("keydown", handleKeyPress);
      return () => window.removeEventListener("keydown", handleKeyPress);
    }
  }, [currentSlideIndex, slides.length, showControls]);

  // Handle touch/swipe navigation
  useEffect(() => {
    let startX = 0;
    let startY = 0;

    const handleTouchStart = (event: TouchEvent) => {
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (!startX || !startY) return;

      const endX = event.changedTouches[0].clientX;
      const endY = event.changedTouches[0].clientY;

      const diffX = startX - endX;
      const diffY = startY - endY;

      // Minimum swipe distance
      const minSwipeDistance = 50;

      if (
        Math.abs(diffX) > Math.abs(diffY) &&
        Math.abs(diffX) > minSwipeDistance
      ) {
        if (diffX > 0) {
          // Swipe left - next slide
          nextSlide();
        } else {
          // Swipe right - previous slide
          previousSlide();
        }
      }
    };

    if (showControls) {
      window.addEventListener("touchstart", handleTouchStart);
      window.addEventListener("touchend", handleTouchEnd);

      return () => {
        window.removeEventListener("touchstart", handleTouchStart);
        window.removeEventListener("touchend", handleTouchEnd);
      };
    }
  }, [currentSlideIndex, slides.length, showControls]);

  const nextSlide = () => {
    if (currentSlideIndex < slides.length - 1) {
      setDirection("forward");
      setCurrentSlideIndex(currentSlideIndex + 1);
      onSlideChange?.(currentSlideIndex + 1);
    } else {
      // End of presentation
      setIsPlaying(false);
      onComplete?.();
    }
  };

  const previousSlide = () => {
    if (currentSlideIndex > 0) {
      setDirection("backward");
      setCurrentSlideIndex(currentSlideIndex - 1);
      onSlideChange?.(currentSlideIndex - 1);
    }
  };

  const goToSlide = (index: number) => {
    if (index >= 0 && index < slides.length) {
      setDirection(index > currentSlideIndex ? "forward" : "backward");
      setCurrentSlideIndex(index);
      onSlideChange?.(index);
    }
  };

  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  if (slides.length === 0) {
    return (
      <div className="flex items-center justify-center w-full h-full bg-gray-100">
        <p className="text-gray-500">No slides to display</p>
      </div>
    );
  }

  const currentSlide = slides[currentSlideIndex];

  return (
    <div className={`relative w-full h-full bg-black-300 ${className}`}>
      {/* Slide Display */}
      <div className="w-full h-full ">
        <AnimatedSlide
          slide={currentSlide}
          direction={direction}
          className="w-full h-full "
        />
      </div>

      {/* Player Controls */}
      {showControls && (
        <PlayerControls
          currentSlide={currentSlideIndex}
          totalSlides={slides.length}
          isPlaying={isPlaying}
          onPrevious={previousSlide}
          onNext={nextSlide}
          onGoToSlide={goToSlide}
          onTogglePlayPause={togglePlayPause}
        />
      )}
    </div>
  );
};
