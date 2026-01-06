'use client';

import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface SlideNavigationProps {
  currentSlide: number;
  totalSlides: number;
  isPlaying: boolean;
  isAutoPlay: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onGoToSlide: (index: number) => void;
  onTogglePlayPause: () => void;
  onToggleAutoPlay: () => void;
  className?: string;
}

export const SlideNavigation: React.FC<SlideNavigationProps> = ({
  currentSlide,
  totalSlides,
  isPlaying,
  isAutoPlay,
  onPrevious,
  onNext,
  onGoToSlide,
  onTogglePlayPause,
  onToggleAutoPlay,
  className = '',
}) => {
  const canGoPrevious = currentSlide > 0;
  const canGoNext = currentSlide < totalSlides - 1;

  return (
    <div className={`flex items-center justify-center space-x-4 ${className}`}>
      {/* Previous Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className="flex items-center space-x-2"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Previous</span>
      </Button>

      {/* Play/Pause Button */}
      <Button
        variant={isPlaying ? "secondary" : "primary"}
        size="sm"
        onClick={onTogglePlayPause}
        className="flex items-center space-x-2"
      >
        {isPlaying ? (
          <>
            <Pause className="w-4 h-4" />
            <span>Pause</span>
          </>
        ) : (
          <>
            <Play className="w-4 h-4" />
            <span>Play</span>
          </>
        )}
      </Button>

      {/* Auto-play Toggle */}
      <Button
        variant={isAutoPlay ? "primary" : "outline"}
        size="sm"
        onClick={onToggleAutoPlay}
        className="flex items-center space-x-2"
      >
        <span>Auto-play {isAutoPlay ? 'ON' : 'OFF'}</span>
      </Button>

      {/* Next Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={onNext}
        disabled={!canGoNext}
        className="flex items-center space-x-2"
      >
        <span>Next</span>
        <ChevronRight className="w-4 h-4" />
      </Button>

      {/* Slide Counter */}
      <div className="flex items-center space-x-2 text-sm text-gray-600">
        <span>{currentSlide + 1}</span>
        <span>of</span>
        <span>{totalSlides}</span>
      </div>

      {/* Slide Thumbnails/Indicators */}
      <div className="flex space-x-1">
        {Array.from({ length: Math.min(totalSlides, 10) }, (_, i) => (
          <button
            key={i}
            onClick={() => onGoToSlide(i)}
            className={`w-8 h-8 rounded border-2 transition-colors ${
              i === currentSlide
                ? 'border-blue-500 bg-blue-500 text-white'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            {i + 1}
          </button>
        ))}
        {totalSlides > 10 && (
          <span className="flex items-center text-sm text-gray-500 ml-2">
            +{totalSlides - 10} more
          </span>
        )}
      </div>
    </div>
  );
};
