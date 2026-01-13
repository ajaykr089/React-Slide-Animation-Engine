"use client";

import { SlidePlayer } from "@/components/player/SlidePlayer";
import { demoSlides } from "./constant";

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
                console.log("Presentation completed!");
              }}
            />
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="bg-gray-800 rounded-lg p-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-4">
              Features Demonstrated
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              <div className="text-gray-300">
                <h3 className="font-semibold text-white mb-2">🎭 Animations</h3>
                <ul className="text-sm space-y-1">
                  <li>• Fade In/Out effects</li>
                  <li>• Fly In animations</li>
                  <li>• Zoom & bounce effects</li>
                  <li>• Typewriter text</li>
                  <li>
                    • <strong>Rare: Shake, Jello, Elastic, Swing</strong>
                  </li>
                </ul>
              </div>
              <div className="text-gray-300">
                <h3 className="font-semibold text-white mb-2">
                  🔄 Transitions
                </h3>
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
                <h3 className="font-semibold text-white mb-2">
                  ⚡ Performance
                </h3>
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
