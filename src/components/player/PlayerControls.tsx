'use client';

import { ChevronLeft, ChevronRight, Play, Pause, RotateCcw, RotateCw } from 'lucide-react';

interface PlayerControlsProps {
  currentSlide: number;
  totalSlides: number;
  isPlaying: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onGoToSlide: (index: number) => void;
  onTogglePlayPause: () => void;
}

export const PlayerControls: React.FC<PlayerControlsProps> = ({
  currentSlide,
  totalSlides,
  isPlaying,
  onPrevious,
  onNext,
  onGoToSlide,
  onTogglePlayPause,
}) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-4">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        {/* Previous Button */}
        <button
          onClick={onPrevious}
          disabled={currentSlide === 0}
          className="p-2 rounded-full hover:bg-white hover:bg-opacity-20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={onTogglePlayPause}
          className="p-2 rounded-full hover:bg-white hover:bg-opacity-20 transition-colors"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <Pause className="w-6 h-6" />
          ) : (
            <Play className="w-6 h-6" />
          )}
        </button>

        {/* Slide Counter */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onGoToSlide(0)}
            className="text-sm hover:underline"
            aria-label="Go to first slide"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <span className="text-sm font-medium">
            {currentSlide + 1} / {totalSlides}
          </span>
          <button
            onClick={() => onGoToSlide(totalSlides - 1)}
            className="text-sm hover:underline"
            aria-label="Go to last slide"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="flex space-x-1">
          {Array.from({ length: Math.min(totalSlides, 10) }, (_, i) => (
            <button
              key={i}
              onClick={() => onGoToSlide(i)}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === currentSlide
                  ? 'bg-white'
                  : 'bg-white bg-opacity-50 hover:bg-opacity-75'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
          {totalSlides > 10 && (
            <span className="text-xs text-white text-opacity-50 ml-2">
              +{totalSlides - 10} more
            </span>
          )}
        </div>

        {/* Next Button */}
        <button
          onClick={onNext}
          disabled={currentSlide === totalSlides - 1}
          className="p-2 rounded-full hover:bg-white hover:bg-opacity-20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Keyboard shortcuts hint */}
      <div className="text-center mt-2 text-xs text-white text-opacity-70">
        Use arrow keys or spacebar to navigate
      </div>
    </div>
  );
};
