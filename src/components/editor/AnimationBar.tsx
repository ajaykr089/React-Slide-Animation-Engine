'use client';

import { useState, useRef, useCallback } from 'react';
import { useAnimationStore } from '@/store/animationStore';
import { ObjectAnimation as ObjectAnimationType } from '@/types';

interface AnimationBarProps {
  animation: ObjectAnimationType;
  slideId: string;
  objectId: string;
  totalDuration: number;
  zoom: number;
  currentTime: number;
  isPlaying: boolean;
}

export const AnimationBar: React.FC<AnimationBarProps> = ({
  animation,
  slideId,
  objectId,
  totalDuration,
  zoom,
  currentTime,
  isPlaying,
}) => {
  const { updateObjectAnimation } = useAnimationStore();
  const [isDragging, setIsDragging] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  const startTime = animation.startTime;
  const duration = animation.animation.duration;
  const delay = animation.animation.delay;
  const endTime = startTime + delay + duration;

  const left = startTime * zoom;
  const width = (delay + duration) * zoom;

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);

    const startX = e.clientX;
    const initialStartTime = startTime;

    const handleMouseMove = (e: MouseEvent) => {
      const deltaX = e.clientX - startX;
      const deltaTime = deltaX / zoom;
      const newStartTime = Math.max(0, Math.min(initialStartTime + deltaTime, totalDuration - duration));

      // Update the animation start time in the store
      updateObjectAnimation(
        slideId,
        objectId,
        animation.id,
        {
          startTime: newStartTime,
        }
      );
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [startTime, duration, zoom, totalDuration, slideId, objectId, animation.id, updateObjectAnimation]);

  const isActive = currentTime >= startTime && currentTime <= endTime;

  return (
    <div
      ref={barRef}
      className={`absolute top-2 h-12 rounded cursor-move select-none transition-colors ${
        isDragging
          ? 'bg-blue-600 shadow-lg'
          : isActive
          ? 'bg-green-500'
          : 'bg-blue-500 hover:bg-blue-600'
      }`}
      style={{
        left: `${left}px`,
        width: `${Math.max(width, 20)}px`, // Minimum width for visibility
      }}
      onMouseDown={handleMouseDown}
    >
      <div className="flex items-center justify-center h-full px-2">
        <span className="text-xs text-white font-medium truncate">
          {animation.animation.type}
        </span>
      </div>

      {/* Animation progress indicator */}
      {isActive && (
        <div
          className="absolute bottom-0 left-0 h-1 bg-white bg-opacity-70 rounded-b"
          style={{
            width: `${((currentTime - startTime) / (delay + duration)) * 100}%`,
          }}
        />
      )}

      {/* Resize handles */}
      <div className="absolute left-0 top-0 w-1 h-full bg-blue-700 cursor-ew-resize rounded-l"></div>
      <div className="absolute right-0 top-0 w-1 h-full bg-blue-700 cursor-ew-resize rounded-r"></div>
    </div>
  );
};
