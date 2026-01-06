'use client';

import { Slide, SlideObject, ObjectAnimation as ObjectAnimationType } from '@/types';
import { SlideTransitionComponent } from './SlideTransition';
import { ObjectAnimation } from './ObjectAnimation';

interface AnimatedSlideProps {
  slide: Slide;
  direction?: 'forward' | 'backward';
  className?: string;
}

export const AnimatedSlide: React.FC<AnimatedSlideProps> = ({
  slide,
  direction = 'forward',
  className = '',
}) => {
  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <SlideTransitionComponent
        config={slide.transition}
        direction={direction}
      >
        {/* Render all slide objects */}
        {slide.objects.map((obj: SlideObject) => (
          <div
            key={obj.id}
            className="absolute"
            style={{
              left: obj.position.x,
              top: obj.position.y,
              width: obj.size.width,
              height: obj.size.height,
              zIndex: obj.animations.length > 0 ? obj.animations[0].layer : 1,
              ...obj.style,
            }}
          >
            {/* Apply object animations */}
            {obj.animations.length > 0 ? (
              <ObjectAnimation
                config={obj.animations[0].animation}
                style={{
                  width: '100%',
                  height: '100%',
                }}
              >
                <SlideObjectRenderer object={obj} />
              </ObjectAnimation>
            ) : (
              <SlideObjectRenderer object={obj} />
            )}
          </div>
        ))}
      </SlideTransitionComponent>
    </div>
  );
};

// Helper component to render different object types
interface SlideObjectRendererProps {
  object: SlideObject;
}

const SlideObjectRenderer: React.FC<SlideObjectRendererProps> = ({ object }) => {
  switch (object.type) {
    case 'text':
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...object.style,
          }}
        >
          {object.content as string}
        </div>
      );

    case 'image':
      return (
        <img
          src={object.content as string}
          alt="Slide object"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            ...object.style,
          }}
        />
      );

    case 'shape':
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: object.content as string || '#ccc',
            ...object.style,
          }}
        />
      );

    case 'component':
      // For custom components, render as is
      return <>{object.content}</>;

    default:
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#f0f0f0',
            border: '1px dashed #ccc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...object.style,
          }}
        >
          Unknown Object Type
        </div>
      );
  }
};
