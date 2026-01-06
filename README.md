# React Slide Animation Engine

**Plug-and-Play Slide Transitions + Object Animations for Web Apps**

A React animation & transition engine similar to PowerPoint / Keynote / Google Slides — but developer-friendly and embeddable inside web applications.

## ✨ Features

### 🎞 Slide Transitions
- **Fade** - Smooth opacity transitions
- **Slide** - Left, right, up, down sliding
- **Zoom** - Scale-based transitions
- **Push** - Directional push effects
- **Flip** - 3D flip animations
- **Cube** - 3D cube rotations

### 🧩 Object Animations
- **Entrance**: Fade In, Fly In, Zoom In, Bounce In
- **Emphasis**: Pulse, Spin, Shake
- **Exit**: Fade Out, Fly Out, Zoom Out
- **Special**: Typewriter text animation
- **Stagger**: Sequential animation delays

### ⏱ Timeline System
- Visual timeline editor
- Draggable animation bars
- Layer-based editing
- Live preview playback

### ▶️ Presentation Player
- Next/previous slide navigation
- Auto-play mode with customizable timing
- Keyboard shortcuts (arrow keys, spacebar, home/end)
- Touch/swipe support for mobile
- Full-screen presentation mode

## 🚀 Quick Start

### Installation

```bash
npm install
npm run dev
```

### Basic Usage

```tsx
import { SlidePlayer } from '@/components/player/SlidePlayer';
import { Slide } from '@/types';

const slides: Slide[] = [
  {
    id: 'slide-1',
    duration: 3000,
    transition: {
      type: 'fade',
      duration: 500,
      delay: 0,
      easing: 'easeInOut',
    },
    objects: [
      {
        id: 'text-1',
        type: 'text',
        content: 'Hello World!',
        position: { x: 100, y: 200 },
        size: { width: 400, height: 50 },
        animations: [
          {
            id: 'fade-in',
            elementId: 'text-1',
            animation: {
              type: 'fadeIn',
              duration: 800,
              delay: 200,
              easing: 'easeOut',
            },
            startTime: 0,
            layer: 1,
          },
        ],
      },
    ],
  },
];

function App() {
  return (
    <SlidePlayer
      slides={slides}
      autoPlay={false}
      showControls={true}
      onSlideChange={(index) => console.log(`Slide: ${index + 1}`)}
    />
  );
}
```

## 📁 Project Structure

```
src/
├── components/
│   ├── animations/
│   │   ├── transitions/     # Slide transition components
│   │   └── objects/         # Object animation components
│   ├── core/                # Core engine components
│   └── player/              # Presentation player
├── store/                   # Zustand state management
├── types/                   # TypeScript type definitions
├── utils/                   # Animation utilities & helpers
└── app/                     # Next.js pages
```

## 🎯 API Reference

### SlidePlayer Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `slides` | `Slide[]` | - | Array of slide configurations |
| `autoPlay` | `boolean` | `false` | Enable auto-play mode |
| `autoPlayDelay` | `number` | `3000` | Delay between slides (ms) |
| `showControls` | `boolean` | `true` | Show player controls |
| `onSlideChange` | `(index: number) => void` | - | Slide change callback |
| `onComplete` | `() => void` | - | Presentation complete callback |

### Animation Types

#### Transitions
- `fade`, `slideLeft`, `slideRight`, `slideUp`, `slideDown`
- `zoom`, `push`, `flip`, `cube`

#### Object Animations
- `fadeIn`, `fadeOut`, `flyIn`, `flyOut`
- `zoomIn`, `zoomOut`, `bounceIn`, `bounceOut`
- `spin`, `pulse`, `typewriter`

### Easing Functions
- `linear`, `easeIn`, `easeOut`, `easeInOut`
- `easeInQuad`, `easeOutQuad`, `easeInOutQuad`
- `easeInCubic`, `easeOutCubic`, `easeInOutCubic`
- And many more...

## 🎮 Controls

### Keyboard Shortcuts
- `←/→` or `↑/↓` - Navigate slides
- `Space` - Next slide
- `Home` - First slide
- `End` - Last slide

### Touch Gestures
- **Swipe left** - Next slide
- **Swipe right** - Previous slide

## 🔧 Development

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# Linting
npm run lint
```

### Architecture

The engine is built with:
- **React 18** - Modern React with hooks
- **TypeScript** - Full type safety
- **Framer Motion** - High-performance animations
- **Zustand** - Lightweight state management
- **Tailwind CSS** - Utility-first styling

## 🎨 Customization

### Custom Animations

Extend the engine by creating new animation components:

```tsx
// src/components/animations/objects/CustomAnimation.tsx
import { motion } from 'framer-motion';
import { AnimationConfig } from '@/types';

export const CustomAnimation: React.FC<{config: AnimationConfig}> = ({config, children}) => {
  return (
    <motion.div
      initial={{ /* initial state */ }}
      animate={{ /* animate state */ }}
      transition={{ /* transition config */ }}
    >
      {children}
    </motion.div>
  );
};
```

### Theme Customization

Override default styles using CSS custom properties or Tailwind utilities.

## 📊 Performance

- **GPU Acceleration** - Hardware-accelerated animations
- **60fps** - Smooth 60 frames per second playback
- **Optimized Rendering** - Efficient React reconciliation
- **Memory Management** - Automatic cleanup and garbage collection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Framer Motion](https://www.framer.com/motion/) for the animation engine
- [Zustand](https://github.com/pmndrs/zustand) for state management
- [Tailwind CSS](https://tailwindcss.com/) for styling utilities
