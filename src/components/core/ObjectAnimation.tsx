'use client';

import { AnimationConfig } from '@/types';
import { FadeIn } from '@/components/animations/objects/FadeIn';
import { FlyIn } from '@/components/animations/objects/FlyIn';
import { ZoomIn } from '@/components/animations/objects/ZoomIn';
import { Bounce } from '@/components/animations/objects/Bounce';
import { Spin } from '@/components/animations/objects/Spin';
import { Pulse } from '@/components/animations/objects/Pulse';
import { Shake } from '@/components/animations/objects/Shake';
import { Elastic } from '@/components/animations/objects/Elastic';
import { Jello } from '@/components/animations/objects/Jello';
import { Swing } from '@/components/animations/objects/Swing';
import { Typewriter } from '@/components/animations/objects/Typewriter';

interface ObjectAnimationProps {
  children: React.ReactNode;
  config: AnimationConfig;
  style?: React.CSSProperties;
}

export const ObjectAnimation: React.FC<ObjectAnimationProps> = ({
  children,
  config,
  style = {},
}) => {
  // Route to the appropriate animation component based on type
  switch (config.type) {
    case 'fadeIn':
      return (
        <FadeIn config={config} style={style}>
          {children}
        </FadeIn>
      );

    case 'flyIn':
      return (
        <FlyIn config={config} style={style}>
          {children}
        </FlyIn>
      );

    case 'zoomIn':
      return (
        <ZoomIn config={config} style={style}>
          {children}
        </ZoomIn>
      );

    case 'bounceIn':
      return (
        <Bounce config={config} style={style}>
          {children}
        </Bounce>
      );

    case 'spin':
      return (
        <Spin config={config} style={style}>
          {children}
        </Spin>
      );

    case 'pulse':
      return (
        <Pulse config={config} style={style}>
          {children}
        </Pulse>
      );

    case 'shake':
      return (
        <Shake config={config} style={style}>
          {children}
        </Shake>
      );

    case 'elastic':
      return (
        <Elastic config={config} style={style}>
          {children}
        </Elastic>
      );

    case 'jello':
      return (
        <Jello config={config} style={style}>
          {children}
        </Jello>
      );

    case 'swing':
      return (
        <Swing config={config} style={style}>
          {children}
        </Swing>
      );

    case 'typewriter':
      return (
        <Typewriter config={config} style={style}>
          {typeof children === 'string' ? children : String(children)}
        </Typewriter>
      );

    // Add more animation types here as they are implemented

    default:
      // Default to fadeIn
      return (
        <FadeIn config={config} style={style}>
          {children}
        </FadeIn>
      );
  }
};
