'use client';

import { TimelineEditor } from '@/components/editor/TimelineEditor';

export default function EditorPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Timeline Editor
          </h1>
          <p className="text-gray-600 text-lg">
            Create and edit professional slide animations with a visual timeline interface
          </p>
        </div>

        <div className="h-[800px]">
          <TimelineEditor />
        </div>

        <div className="mt-8 bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">How to Use</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Timeline Controls</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>Play/Pause:</strong> Control timeline playback</li>
                <li>• <strong>Seek:</strong> Jump to different time positions</li>
                <li>• <strong>Zoom:</strong> Adjust timeline zoom level</li>
                <li>• <strong>Slide Selector:</strong> Switch between slides</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Layer Management</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>Visibility:</strong> Show/hide objects</li>
                <li>• <strong>Add Objects:</strong> Create new slide elements</li>
                <li>• <strong>Delete:</strong> Remove unwanted objects</li>
                <li>• <strong>Layer Info:</strong> View object details and animations</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Animation Bars</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>Drag:</strong> Move animations in time</li>
                <li>• <strong>Resize:</strong> Adjust animation duration</li>
                <li>• <strong>Color Coding:</strong> Active (green) vs inactive (blue)</li>
                <li>• <strong>Progress:</strong> Visual playback progress</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Tips</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Use zoom for precise timing adjustments</li>
                <li>• Layer objects properly for correct rendering</li>
                <li>• Test animations in the player after editing</li>
                <li>• Save your work regularly</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
