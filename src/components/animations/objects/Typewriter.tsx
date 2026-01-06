'use client';

import { useState, useEffect } from 'react';
import { AnimationConfig } from '@/types';

interface TypewriterProps {
  children: string;
  config: AnimationConfig;
  style?: React.CSSProperties;
}

export const Typewriter: React.FC<TypewriterProps> = ({
  children,
  config,
  style = {},
}) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!children || currentIndex >= children.length) return;

    const timer = setTimeout(() => {
      setDisplayText(children.slice(0, currentIndex + 1));
      setCurrentIndex(currentIndex + 1);
    }, config.duration / children.length);

    return () => clearTimeout(timer);
  }, [children, currentIndex, config.duration]);

  // Reset when config changes
  useEffect(() => {
    setDisplayText('');
    setCurrentIndex(0);
  }, [config]);

  return (
    <span style={style}>
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
};
