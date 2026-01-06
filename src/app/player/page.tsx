'use client';

import { SlidePlayer } from '@/components/player/SlidePlayer';
import { Slide } from '@/types';

const demoSlides: Slide[] = [
  // Slide 1: Introduction with basic animations
  {
    id: 'slide-1-intro',
    duration: 5000,
    transition: {
      type: 'fade',
      duration: 800,
      delay: 0,
      easing: 'easeInOut',
    },
    objects: [
      {
        id: 'main-title',
        type: 'text',
        content: '🎬 React Slide Animation Engine',
        position: { x: 50, y: 150 },
        size: { width: 700, height: 80 },
        style: {
          fontSize: '3rem',
          fontWeight: 'bold',
          color: '#ffffff',
          textAlign: 'center',
          textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
        },
        animations: [
          {
            id: 'title-fade-in',
            elementId: 'main-title',
            animation: {
              type: 'fadeIn',
              duration: 1200,
              delay: 300,
              easing: 'easeOut',
            },
            startTime: 0,
            layer: 1,
          },
        ],
      },
      {
        id: 'subtitle',
        type: 'text',
        content: 'Professional slide transitions & object animations',
        position: { x: 50, y: 250 },
        size: { width: 700, height: 50 },
        style: {
          fontSize: '1.5rem',
          color: '#cccccc',
          textAlign: 'center',
        },
        animations: [
          {
            id: 'subtitle-fly-in',
            elementId: 'subtitle',
            animation: {
              type: 'flyIn',
              duration: 1000,
              delay: 1000,
              easing: 'easeOutCubic',
            },
            startTime: 0,
            layer: 2,
          },
        ],
      },
      {
        id: 'version-badge',
        type: 'text',
        content: '✨ v1.0 - Complete Implementation',
        position: { x: 250, y: 320 },
        size: { width: 300, height: 30 },
        style: {
          fontSize: '1.1rem',
          color: '#00ff88',
          textAlign: 'center',
          backgroundColor: 'rgba(0,255,136,0.1)',
          padding: '8px',
          borderRadius: '20px',
          border: '1px solid #00ff88',
        },
        animations: [
          {
            id: 'badge-zoom',
            elementId: 'version-badge',
            animation: {
              type: 'zoomIn',
              duration: 800,
              delay: 2000,
              easing: 'easeOutBack',
            },
            startTime: 0,
            layer: 3,
          },
        ],
      },
    ],
  },

  // Slide 2: Basic animations showcase
  {
    id: 'slide-2-basic-animations',
    duration: 6000,
    transition: {
      type: 'slideLeft',
      duration: 1000,
      delay: 0,
      easing: 'easeInOutCubic',
    },
    objects: [
      {
        id: 'basic-title',
        type: 'text',
        content: '🎭 Basic Animation Effects',
        position: { x: 200, y: 80 },
        size: { width: 400, height: 50 },
        style: {
          fontSize: '2rem',
          fontWeight: 'bold',
          color: '#ffffff',
          textAlign: 'center',
        },
        animations: [
          {
            id: 'basic-title-bounce',
            elementId: 'basic-title',
            animation: {
              type: 'bounceIn',
              duration: 1000,
              delay: 200,
              easing: 'easeOutBounce',
            },
            startTime: 0,
            layer: 1,
          },
        ],
      },
      {
        id: 'fade-demo',
        type: 'text',
        content: '🌟 Fade In/Out',
        position: { x: 100, y: 160 },
        size: { width: 200, height: 40 },
        style: {
          fontSize: '1.3rem',
          fontWeight: 'bold',
          color: '#4ecdc4',
        },
        animations: [
          {
            id: 'fade-demo-anim',
            elementId: 'fade-demo',
            animation: {
              type: 'fadeIn',
              duration: 800,
              delay: 800,
              easing: 'easeOut',
            },
            startTime: 0,
            layer: 2,
          },
        ],
      },
      {
        id: 'fly-demo',
        type: 'text',
        content: '🚀 Fly In Animation',
        position: { x: 400, y: 160 },
        size: { width: 250, height: 40 },
        style: {
          fontSize: '1.3rem',
          fontWeight: 'bold',
          color: '#ffe66d',
        },
        animations: [
          {
            id: 'fly-demo-anim',
            elementId: 'fly-demo',
            animation: {
              type: 'flyIn',
              duration: 1000,
              delay: 1200,
              easing: 'easeOutCubic',
            },
            startTime: 0,
            layer: 3,
          },
        ],
      },
      {
        id: 'zoom-demo',
        type: 'text',
        content: '🔍 Zoom Effect',
        position: { x: 100, y: 220 },
        size: { width: 200, height: 40 },
        style: {
          fontSize: '1.3rem',
          fontWeight: 'bold',
          color: '#ff6b6b',
        },
        animations: [
          {
            id: 'zoom-demo-anim',
            elementId: 'zoom-demo',
            animation: {
              type: 'zoomIn',
              duration: 600,
              delay: 1600,
              easing: 'easeOutBack',
            },
            startTime: 0,
            layer: 4,
          },
        ],
      },
      {
        id: 'bounce-demo',
        type: 'text',
        content: '🏀 Bounce Animation',
        position: { x: 400, y: 220 },
        size: { width: 250, height: 40 },
        style: {
          fontSize: '1.3rem',
          fontWeight: 'bold',
          color: '#a8e6cf',
        },
        animations: [
          {
            id: 'bounce-demo-anim',
            elementId: 'bounce-demo',
            animation: {
              type: 'bounceIn',
              duration: 1000,
              delay: 2000,
              easing: 'easeOutBounce',
            },
            startTime: 0,
            layer: 5,
          },
        ],
      },
      {
        id: 'spin-demo',
        type: 'text',
        content: '🌀 Continuous Spin',
        position: { x: 100, y: 280 },
        size: { width: 200, height: 40 },
        style: {
          fontSize: '1.3rem',
          fontWeight: 'bold',
          color: '#dda0dd',
        },
        animations: [
          {
            id: 'spin-demo-anim',
            elementId: 'spin-demo',
            animation: {
              type: 'spin',
              duration: 2000,
              delay: 2400,
              easing: 'linear',
              repeat: -1,
            },
            startTime: 0,
            layer: 6,
          },
        ],
      },
      {
        id: 'pulse-demo',
        type: 'text',
        content: '💓 Pulse Effect',
        position: { x: 400, y: 280 },
        size: { width: 200, height: 40 },
        style: {
          fontSize: '1.3rem',
          fontWeight: 'bold',
          color: '#ff9999',
        },
        animations: [
          {
            id: 'pulse-demo-anim',
            elementId: 'pulse-demo',
            animation: {
              type: 'pulse',
              duration: 1500,
              delay: 2800,
              easing: 'easeInOut',
              repeat: -1,
            },
            startTime: 0,
            layer: 7,
          },
        ],
      },
      {
        id: 'typewriter-demo',
        type: 'text',
        content: '⌨️ Typewriter Effect',
        position: { x: 250, y: 340 },
        size: { width: 300, height: 40 },
        style: {
          fontSize: '1.3rem',
          fontWeight: 'bold',
          color: '#87ceeb',
          textAlign: 'center',
        },
        animations: [
          {
            id: 'typewriter-demo-anim',
            elementId: 'typewriter-demo',
            animation: {
              type: 'typewriter',
              duration: 2000,
              delay: 3200,
              easing: 'linear',
            },
            startTime: 0,
            layer: 8,
          },
        ],
      },
    ],
  },

  // Slide 3: Rare animations showcase
  {
    id: 'slide-3-rare-animations',
    duration: 8000,
    transition: {
      type: 'cube',
      duration: 1200,
      delay: 0,
      easing: 'easeInOutCubic',
    },
    objects: [
      {
        id: 'rare-title',
        type: 'text',
        content: '✨ Rare & Special Animation Effects',
        position: { x: 100, y: 60 },
        size: { width: 600, height: 60 },
        style: {
          fontSize: '2.2rem',
          fontWeight: 'bold',
          color: '#ffffff',
          textAlign: 'center',
        },
        animations: [
          {
            id: 'rare-title-elastic',
            elementId: 'rare-title',
            animation: {
              type: 'elastic',
              duration: 1200,
              delay: 300,
              easing: 'easeOutElastic',
            },
            startTime: 0,
            layer: 1,
          },
        ],
      },
      {
        id: 'shake-demo',
        type: 'text',
        content: '🎯 SHAKE - Horizontal Impact',
        position: { x: 50, y: 150 },
        size: { width: 300, height: 45 },
        style: {
          fontSize: '1.4rem',
          fontWeight: 'bold',
          color: '#ff6b6b',
          backgroundColor: 'rgba(255,107,107,0.1)',
          padding: '10px',
          borderRadius: '8px',
          border: '2px solid #ff6b6b',
        },
        animations: [
          {
            id: 'shake-anim',
            elementId: 'shake-demo',
            animation: {
              type: 'shake',
              duration: 1000,
              delay: 1000,
              easing: 'linear',
            },
            startTime: 0,
            layer: 2,
          },
        ],
      },
      {
        id: 'jello-demo',
        type: 'text',
        content: '🫨 JELLO - Organic Deformation',
        position: { x: 400, y: 150 },
        size: { width: 300, height: 45 },
        style: {
          fontSize: '1.4rem',
          fontWeight: 'bold',
          color: '#4ecdc4',
          backgroundColor: 'rgba(78,205,196,0.1)',
          padding: '10px',
          borderRadius: '8px',
          border: '2px solid #4ecdc4',
        },
        animations: [
          {
            id: 'jello-anim',
            elementId: 'jello-demo',
            animation: {
              type: 'jello',
              duration: 1200,
              delay: 2200,
              easing: 'easeOutElastic',
            },
            startTime: 0,
            layer: 3,
          },
        ],
      },
      {
        id: 'elastic-demo',
        type: 'text',
        content: '🏀 ELASTIC - Bouncy Scaling',
        position: { x: 50, y: 220 },
        size: { width: 300, height: 45 },
        style: {
          fontSize: '1.4rem',
          fontWeight: 'bold',
          color: '#ffe66d',
          backgroundColor: 'rgba(255,230,109,0.1)',
          padding: '10px',
          borderRadius: '8px',
          border: '2px solid #ffe66d',
        },
        animations: [
          {
            id: 'elastic-anim',
            elementId: 'elastic-demo',
            animation: {
              type: 'elastic',
              duration: 1400,
              delay: 3500,
              easing: 'easeOutElastic',
            },
            startTime: 0,
            layer: 4,
          },
        ],
      },
      {
        id: 'swing-demo',
        type: 'text',
        content: '🎪 SWING - Pendulum Motion',
        position: { x: 400, y: 220 },
        size: { width: 300, height: 45 },
        style: {
          fontSize: '1.4rem',
          fontWeight: 'bold',
          color: '#a8e6cf',
          backgroundColor: 'rgba(168,230,207,0.1)',
          padding: '10px',
          borderRadius: '8px',
          border: '2px solid #a8e6cf',
        },
        animations: [
          {
            id: 'swing-anim',
            elementId: 'swing-demo',
            animation: {
              type: 'swing',
              duration: 2500,
              delay: 5000,
              easing: 'easeOutCubic',
            },
            startTime: 0,
            layer: 5,
          },
        ],
      },
      {
        id: 'combo-effects',
        type: 'text',
        content: '🎊 Combined Animation Effects',
        position: { x: 200, y: 300 },
        size: { width: 400, height: 50 },
        style: {
          fontSize: '1.6rem',
          fontWeight: 'bold',
          color: '#ffffff',
          textAlign: 'center',
          backgroundColor: 'rgba(255,255,255,0.1)',
          padding: '15px',
          borderRadius: '12px',
          border: '2px solid rgba(255,255,255,0.3)',
        },
        animations: [
          {
            id: 'combo-bounce-spin',
            elementId: 'combo-effects',
            animation: {
              type: 'bounceIn',
              duration: 1000,
              delay: 6500,
              easing: 'easeOutBounce',
            },
            startTime: 0,
            layer: 6,
          },
          {
            id: 'combo-spin-continuous',
            elementId: 'combo-effects',
            animation: {
              type: 'spin',
              duration: 3000,
              delay: 7500,
              easing: 'linear',
              repeat: 2,
            },
            startTime: 0,
            layer: 7,
          },
        ],
      },
    ],
  },

  // Slide 4: Transitions showcase
  {
    id: 'slide-4-transitions',
    duration: 10000,
    transition: {
      type: 'push',
      duration: 1500,
      delay: 0,
      easing: 'easeInOutCubic',
    },
    objects: [
      {
        id: 'transitions-title',
        type: 'text',
        content: '🔄 Professional Slide Transitions',
        position: { x: 150, y: 80 },
        size: { width: 500, height: 60 },
        style: {
          fontSize: '2.2rem',
          fontWeight: 'bold',
          color: '#ffffff',
          textAlign: 'center',
        },
        animations: [
          {
            id: 'transitions-title-fade',
            elementId: 'transitions-title',
            animation: {
              type: 'fadeIn',
              duration: 800,
              delay: 500,
              easing: 'easeOut',
            },
            startTime: 0,
            layer: 1,
          },
        ],
      },
      {
        id: 'transition-1',
        type: 'text',
        content: '1. Fade Transition',
        position: { x: 100, y: 180 },
        size: { width: 300, height: 40 },
        style: {
          fontSize: '1.4rem',
          fontWeight: 'bold',
          color: '#4ecdc4',
        },
        animations: [
          {
            id: 'trans1-slide-in',
            elementId: 'transition-1',
            animation: {
              type: 'slideInLeft',
              duration: 800,
              delay: 1200,
              easing: 'easeOutCubic',
            },
            startTime: 0,
            layer: 2,
          },
        ],
      },
      {
        id: 'transition-2',
        type: 'text',
        content: '2. Slide Transitions',
        position: { x: 100, y: 240 },
        size: { width: 300, height: 40 },
        style: {
          fontSize: '1.4rem',
          fontWeight: 'bold',
          color: '#ffe66d',
        },
        animations: [
          {
            id: 'trans2-slide-in',
            elementId: 'transition-2',
            animation: {
              type: 'slideInRight',
              duration: 800,
              delay: 2200,
              easing: 'easeOutCubic',
            },
            startTime: 0,
            layer: 3,
          },
        ],
      },
      {
        id: 'transition-3',
        type: 'text',
        content: '3. Zoom & Scale',
        position: { x: 100, y: 300 },
        size: { width: 300, height: 40 },
        style: {
          fontSize: '1.4rem',
          fontWeight: 'bold',
          color: '#ff6b6b',
        },
        animations: [
          {
            id: 'trans3-zoom-in',
            elementId: 'transition-3',
            animation: {
              type: 'zoomIn',
              duration: 600,
              delay: 3200,
              easing: 'easeOutBack',
            },
            startTime: 0,
            layer: 4,
          },
        ],
      },
      {
        id: 'transition-4',
        type: 'text',
        content: '4. 3D Cube Effect',
        position: { x: 450, y: 180 },
        size: { width: 300, height: 40 },
        style: {
          fontSize: '1.4rem',
          fontWeight: 'bold',
          color: '#a8e6cf',
        },
        animations: [
          {
            id: 'trans4-elastic',
            elementId: 'transition-4',
            animation: {
              type: 'elastic',
              duration: 1000,
              delay: 4000,
              easing: 'easeOutElastic',
            },
            startTime: 0,
            layer: 5,
          },
        ],
      },
      {
        id: 'transition-5',
        type: 'text',
        content: '5. Flip Animation',
        position: { x: 450, y: 240 },
        size: { width: 300, height: 40 },
        style: {
          fontSize: '1.4rem',
          fontWeight: 'bold',
          color: '#dda0dd',
        },
        animations: [
          {
            id: 'trans5-jello',
            elementId: 'transition-5',
            animation: {
              type: 'jello',
              duration: 1000,
              delay: 5200,
              easing: 'easeOutElastic',
            },
            startTime: 0,
            layer: 6,
          },
        ],
      },
      {
        id: 'transition-6',
        type: 'text',
        content: '6. Push Transition',
        position: { x: 450, y: 300 },
        size: { width: 300, height: 40 },
        style: {
          fontSize: '1.4rem',
          fontWeight: 'bold',
          color: '#87ceeb',
        },
        animations: [
          {
            id: 'trans6-shake',
            elementId: 'transition-6',
            animation: {
              type: 'shake',
              duration: 800,
              delay: 6400,
              easing: 'linear',
            },
            startTime: 0,
            layer: 7,
          },
        ],
      },
      {
        id: 'controls-demo',
        type: 'text',
        content: '🎮 Interactive Controls Available',
        position: { x: 200, y: 380 },
        size: { width: 400, height: 40 },
        style: {
          fontSize: '1.3rem',
          fontWeight: 'bold',
          color: '#ffffff',
          textAlign: 'center',
          backgroundColor: 'rgba(0,255,136,0.1)',
          padding: '12px',
          borderRadius: '8px',
          border: '1px solid #00ff88',
        },
        animations: [
          {
            id: 'controls-pulse',
            elementId: 'controls-demo',
            animation: {
              type: 'pulse',
              duration: 2000,
              delay: 7500,
              easing: 'easeInOut',
              repeat: -1,
            },
            startTime: 0,
            layer: 8,
          },
        ],
      },
    ],
  },

  // Slide 5: Features overview
  {
    id: 'slide-5-features',
    duration: 8000,
    transition: {
      type: 'zoom',
      duration: 1200,
      delay: 0,
      easing: 'easeInOutBack',
    },
    objects: [
      {
        id: 'features-title',
        type: 'text',
        content: '🚀 Complete Feature Set',
        position: { x: 200, y: 60 },
        size: { width: 400, height: 60 },
        style: {
          fontSize: '2.5rem',
          fontWeight: 'bold',
          color: '#ffffff',
          textAlign: 'center',
        },
        animations: [
          {
            id: 'features-title-swing',
            elementId: 'features-title',
            animation: {
              type: 'swing',
              duration: 1500,
              delay: 300,
              easing: 'easeOutCubic',
            },
            startTime: 0,
            layer: 1,
          },
        ],
      },
      {
        id: 'timeline-feature',
        type: 'text',
        content: '⏱️ Visual Timeline Editor\nDrag & drop animations',
        position: { x: 50, y: 160 },
        size: { width: 300, height: 80 },
        style: {
          fontSize: '1.2rem',
          color: '#ffe66d',
          backgroundColor: 'rgba(255,230,109,0.1)',
          padding: '15px',
          borderRadius: '8px',
          border: '1px solid #ffe66d',
          lineHeight: '1.4',
        },
        animations: [
          {
            id: 'timeline-feature-fly',
            elementId: 'timeline-feature',
            animation: {
              type: 'flyIn',
              duration: 800,
              delay: 1000,
              easing: 'easeOutCubic',
            },
            startTime: 0,
            layer: 2,
          },
        ],
      },
      {
        id: 'export-feature',
        type: 'text',
        content: '💾 Export/Import\nJSON persistence',
        position: { x: 400, y: 160 },
        size: { width: 250, height: 80 },
        style: {
          fontSize: '1.2rem',
          color: '#4ecdc4',
          backgroundColor: 'rgba(78,205,196,0.1)',
          padding: '15px',
          borderRadius: '8px',
          border: '1px solid #4ecdc4',
          lineHeight: '1.4',
        },
        animations: [
          {
            id: 'export-feature-zoom',
            elementId: 'export-feature',
            animation: {
              type: 'zoomIn',
              duration: 600,
              delay: 2000,
              easing: 'easeOutBack',
            },
            startTime: 0,
            layer: 3,
          },
        ],
      },
      {
        id: 'controls-feature',
        type: 'text',
        content: '🎮 Full Controls\nKeyboard, touch, auto-play',
        position: { x: 50, y: 270 },
        size: { width: 300, height: 80 },
        style: {
          fontSize: '1.2rem',
          color: '#ff6b6b',
          backgroundColor: 'rgba(255,107,107,0.1)',
          padding: '15px',
          borderRadius: '8px',
          border: '1px solid #ff6b6b',
          lineHeight: '1.4',
        },
        animations: [
          {
            id: 'controls-feature-bounce',
            elementId: 'controls-feature',
            animation: {
              type: 'bounceIn',
              duration: 800,
              delay: 2800,
              easing: 'easeOutBounce',
            },
            startTime: 0,
            layer: 4,
          },
        ],
      },
      {
        id: 'performance-feature',
        type: 'text',
        content: '⚡ High Performance\n60fps GPU acceleration',
        position: { x: 400, y: 270 },
        size: { width: 250, height: 80 },
        style: {
          fontSize: '1.2rem',
          color: '#a8e6cf',
          backgroundColor: 'rgba(168,230,207,0.1)',
          padding: '15px',
          borderRadius: '8px',
          border: '1px solid #a8e6cf',
          lineHeight: '1.4',
        },
        animations: [
          {
            id: 'performance-feature-elastic',
            elementId: 'performance-feature',
            animation: {
              type: 'elastic',
              duration: 1000,
              delay: 3800,
              easing: 'easeOutElastic',
            },
            startTime: 0,
            layer: 5,
          },
        ],
      },
      {
        id: 'code-feature',
        type: 'text',
        content: '<AnimatedSlide transition="fade">\n  <ObjectAnimation type="bounceIn">\n    Content\n  </ObjectAnimation>\n</AnimatedSlide>',
        position: { x: 150, y: 390 },
        size: { width: 500, height: 60 },
        style: {
          fontSize: '0.9rem',
          fontFamily: 'monospace',
          color: '#00ff88',
          backgroundColor: 'rgba(0,0,0,0.7)',
          padding: '10px',
          borderRadius: '6px',
          border: '1px solid #00ff88',
          lineHeight: '1.3',
        },
        animations: [
          {
            id: 'code-typewriter',
            elementId: 'code-feature',
            animation: {
              type: 'typewriter',
              duration: 3000,
              delay: 5000,
              easing: 'linear',
            },
            startTime: 0,
            layer: 6,
          },
        ],
      },
    ],
  },
];

export default function PlayerPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            Slide Animation Engine Demo
          </h1>
          <p className="text-gray-300 text-lg">
            Experience professional slide transitions and object animations
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="bg-black rounded-lg overflow-hidden shadow-2xl">
            <SlidePlayer
              slides={demoSlides}
              autoPlay={false}
              showControls={true}
              className="aspect-video"
              onSlideChange={(index) => {
                console.log(`Slide changed to: ${index + 1}`);
              }}
              onComplete={() => {
                console.log('Presentation completed!');
              }}
            />
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="bg-gray-800 rounded-lg p-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-4">Features Demonstrated</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              <div className="text-gray-300">
                <h3 className="font-semibold text-white mb-2">🎭 Animations</h3>
                <ul className="text-sm space-y-1">
                  <li>• Fade In/Out effects</li>
                  <li>• Fly In animations</li>
                  <li>• Zoom & bounce effects</li>
                  <li>• Typewriter text</li>
                  <li>• <strong>Rare: Shake, Jello, Elastic, Swing</strong></li>
                </ul>
              </div>
              <div className="text-gray-300">
                <h3 className="font-semibold text-white mb-2">🔄 Transitions</h3>
                <ul className="text-sm space-y-1">
                  <li>• Fade transitions</li>
                  <li>• Slide transitions</li>
                  <li>• Zoom & flip effects</li>
                  <li>• Cube 3D transitions</li>
                  <li>• Smooth easing curves</li>
                </ul>
              </div>
              <div className="text-gray-300">
                <h3 className="font-semibold text-white mb-2">🎮 Controls</h3>
                <ul className="text-sm space-y-1">
                  <li>• Keyboard navigation</li>
                  <li>• Touch/swipe support</li>
                  <li>• Auto-play mode</li>
                  <li>• Timeline scrubbing</li>
                  <li>• Full presentation mode</li>
                </ul>
              </div>
              <div className="text-gray-300">
                <h3 className="font-semibold text-white mb-2">⚡ Performance</h3>
                <ul className="text-sm space-y-1">
                  <li>• GPU acceleration</li>
                  <li>• 60fps animations</li>
                  <li>• Optimized rendering</li>
                  <li>• Timeline editor</li>
                  <li>• Export/import JSON</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
