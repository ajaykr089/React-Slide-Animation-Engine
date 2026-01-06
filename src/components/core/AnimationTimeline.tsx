'use client';

import { useEffect, useState } from 'react';
import { ObjectAnimation as ObjectAnimationType } from '@/types';
import { ObjectAnimation } from './ObjectAnimation';

interface AnimationTimelineProps {
  animations: ObjectAnimationType[];
  isPlaying?: boolean;
  currentTime?: number;
  onTimeUpdate?: (time: number) => void;
  onAnimationComplete?: (animationId: string) => void;
  children: React.ReactNode;
}

export const AnimationTimeline: React.FC<AnimationTimelineProps> = ({
  animations,
  isPlaying = false,
  currentTime = 0,
  onTimeUpdate,
  onAnimationComplete,
  children,
}) => {
  const [activeAnimations, setActiveAnimations] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const newTime = currentTime + 100; // 100ms intervals
      onTimeUpdate?.(newTime);

      // Check which animations should be active at this time
      const newActiveAnimations = new Set<string>();

      animations.forEach((animation) => {
        const startTime = animation.startTime;
        const endTime = startTime + animation.animation.delay + animation.animation.duration;

        if (newTime >= startTime && newTime <= endTime) {
          newActiveAnimations.add(animation.id);
        }

        // Check if animation just completed
        if (newTime >= endTime && activeAnimations.has(animation.id) && !newActiveAnimations.has(animation.id)) {
          onAnimationComplete?.(animation.id);
        }
      });

      setActiveAnimations(newActiveAnimations);
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, currentTime, animations, activeAnimations, onTimeUpdate, onAnimationComplete]);

  return (
    <div className="relative w-full h-full">
      {children}

      {/* Render active animations */}
      {animations.map((animation) => {
        const isActive = activeAnimations.has(animation.id);

        if (!isActive) return null;

        return (
          <div
            key={animation.id}
            className="absolute"
            style={{
              zIndex: animation.layer,
            }}
          >
            <ObjectAnimation
              config={animation.animation}
              style={{
                position: 'absolute',
                // Position would be handled by the parent slide component
              }}
            >
              <div>Animation {animation.id}</div>
            </ObjectAnimation>
          </div>
        );
      })}
    </div>
  );
};
