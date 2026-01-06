'use client';

import React, { forwardRef, useState } from 'react';

interface SliderProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
}

export const Slider = forwardRef<HTMLDivElement, SliderProps>(
  ({ value, onValueChange, min = 0, max = 100, step = 1, className = '' }, ref) => {
    const [isDragging, setIsDragging] = useState(false);

    const handleMouseDown = (e: React.MouseEvent) => {
      setIsDragging(true);
      handleValueChange(e);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        handleValueChange(e);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    const handleValueChange = (e: React.MouseEvent | MouseEvent) => {
      if (!ref || typeof ref === 'function') return;

      const rect = (ref as React.RefObject<HTMLDivElement>).current?.getBoundingClientRect();
      if (!rect) return;

      const x = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, x / rect.width));
      const newValue = Math.round((percentage * (max - min) + min) / step) * step;

      onValueChange(newValue);
    };

    React.useEffect(() => {
      if (isDragging) {
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
        return () => {
          document.removeEventListener('mousemove', handleMouseMove);
          document.removeEventListener('mouseup', handleMouseUp);
        };
      }
    }, [isDragging]);

    const percentage = ((value - min) / (max - min)) * 100;

    return (
      <div
        ref={ref}
        className={`relative h-2 bg-gray-200 rounded-full cursor-pointer ${className}`}
        onMouseDown={handleMouseDown}
      >
        <div
          className="absolute h-full bg-blue-600 rounded-full"
          style={{ width: `${percentage}%` }}
        />
        <div
          className="absolute w-4 h-4 bg-white border-2 border-blue-600 rounded-full -mt-1 -ml-2 shadow-md"
          style={{ left: `${percentage}%` }}
        />
      </div>
    );
  }
);

Slider.displayName = 'Slider';
