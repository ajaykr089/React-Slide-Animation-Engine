'use client';

import { Play, Pause, SkipBack, SkipForward, ZoomIn, ZoomOut } from 'lucide-react';

interface TimelineControlsProps {
  isPlaying: boolean;
  currentTime: number;
  totalDuration: number;
  zoom: number;
  onPlayPause: () => void;
  onSeek: (time: number) => void;
  onZoomChange: (zoom: number) => void;
}

export const TimelineControls: React.FC<TimelineControlsProps> = ({
  isPlaying,
  currentTime,
  totalDuration,
  zoom,
  onPlayPause,
  onSeek,
  onZoomChange,
}) => {
  const formatTime = (time: number): string => {
    const seconds = Math.floor(time / 1000);
    const milliseconds = Math.floor((time % 1000) / 100);
    return `${seconds}.${milliseconds}s`;
  };

  const handleSeekToStart = () => onSeek(0);
  const handleSeekToEnd = () => onSeek(totalDuration);

  const handleZoomIn = () => onZoomChange(zoom * 1.2);
  const handleZoomOut = () => onZoomChange(zoom / 1.2);

  return (
    <div className="flex items-center space-x-2">
      {/* Playback Controls */}
      <button
        onClick={handleSeekToStart}
        className="p-1 rounded hover:bg-gray-200 transition-colors"
        title="Seek to start"
      >
        <SkipBack className="w-4 h-4" />
      </button>

      <button
        onClick={onPlayPause}
        className="p-2 rounded hover:bg-gray-200 transition-colors"
        title={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <Pause className="w-4 h-4" />
        ) : (
          <Play className="w-4 h-4" />
        )}
      </button>

      <button
        onClick={handleSeekToEnd}
        className="p-1 rounded hover:bg-gray-200 transition-colors"
        title="Seek to end"
      >
        <SkipForward className="w-4 h-4" />
      </button>

      {/* Time Display */}
      <div className="text-sm font-mono bg-gray-100 px-2 py-1 rounded min-w-[80px] text-center">
        {formatTime(currentTime)} / {formatTime(totalDuration)}
      </div>

      {/* Zoom Controls */}
      <div className="flex items-center space-x-1">
        <button
          onClick={handleZoomOut}
          className="p-1 rounded hover:bg-gray-200 transition-colors"
          title="Zoom out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <span className="text-sm min-w-[40px] text-center">
          {Math.round(zoom * 100)}%
        </span>

        <button
          onClick={handleZoomIn}
          className="p-1 rounded hover:bg-gray-200 transition-colors"
          title="Zoom in"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
