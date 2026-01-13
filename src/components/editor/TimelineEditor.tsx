"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { useAnimationStore } from "@/store/animationStore";
import { AnimationBar } from "./AnimationBar";
import { TimelineControls } from "./TimelineControls";
import { LayerPanel } from "./LayerPanel";
import { createSampleAnimationData } from "@/utils/exportImport";

export const TimelineEditor: React.FC = () => {
  const { data, importData } = useAnimationStore();
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const playbackRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize with sample data if no slides exist
  useEffect(() => {
    if (data.slides.length === 0) {
      const sampleData = createSampleAnimationData();
      importData(sampleData);
    }
  }, [data.slides.length, importData]);

  const slides = data.slides;
  const selectedSlide = slides[selectedSlideIndex];
  const totalDuration = selectedSlide?.duration || 0;

  // Timeline playback effect
  useEffect(() => {
    if (isPlaying) {
      playbackRef.current = setInterval(() => {
        setCurrentTime((prevTime) => {
          const nextTime = prevTime + 100; // Advance by 100ms
          if (nextTime >= totalDuration) {
            setIsPlaying(false);
            return totalDuration;
          }
          return nextTime;
        });
      }, 100); // Update every 100ms
    } else {
      if (playbackRef.current) {
        clearInterval(playbackRef.current);
        playbackRef.current = null;
      }
    }

    return () => {
      if (playbackRef.current) {
        clearInterval(playbackRef.current);
      }
    };
  }, [isPlaying, totalDuration]);

  const handleTimeUpdate = useCallback(
    (time: number) => {
      setCurrentTime(Math.max(0, Math.min(time, totalDuration)));
    },
    [totalDuration]
  );

  const handleZoomChange = useCallback((newZoom: number) => {
    setZoom(Math.max(0.1, Math.min(5, newZoom)));
  }, []);

  const handlePlayPause = useCallback(() => {
    setIsPlaying(!isPlaying);
  }, [isPlaying]);

  const handleSeek = useCallback((time: number) => {
    setCurrentTime(time);
  }, []);

  if (!selectedSlide) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
        <p className="text-gray-500">No slide selected</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-gray-50">
        <h2 className="text-lg font-semibold text-gray-800">Timeline Editor</h2>
        <div className="flex items-center space-x-4">
          <select
            value={selectedSlideIndex}
            onChange={(e) => setSelectedSlideIndex(Number(e.target.value))}
            className="px-3 py-1 border rounded text-sm">
            {slides.map((slide, index) => (
              <option key={slide.id} value={index}>
                Slide {index + 1}: {slide.id}
              </option>
            ))}
          </select>
          <TimelineControls
            isPlaying={isPlaying}
            currentTime={currentTime}
            totalDuration={totalDuration}
            zoom={zoom}
            onPlayPause={handlePlayPause}
            onSeek={handleSeek}
            onZoomChange={handleZoomChange}
          />
        </div>
      </div>

      {/* Timeline Area */}
      <div className="flex flex-1 overflow-hidden ">
        {/* Layer Panel */}
        <div className="w-64 border-r bg-gray-50">
          <LayerPanel
            // slide={selectedSlide}
            selectedSlideIndex={selectedSlideIndex}
          />
        </div>

        {/* Timeline Grid */}
        <div className="flex-1 overflow-auto">
          <div
            ref={timelineRef}
            className="relative"
            style={{ width: `${totalDuration * zoom}px`, minWidth: "100%" }}>
            {/* Time ruler */}
            <div className="h-8 border-b bg-gray-100 flex items-end">
              {Array.from(
                { length: Math.ceil(totalDuration / 1000) + 1 },
                (_, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center"
                    style={{
                      width: `${1000 * zoom}px`,
                      marginLeft: i === 0 ? "0" : "0",
                    }}>
                    <div className="text-xs text-gray-500 mb-1">{i}s</div>
                    <div className="w-px h-4 bg-gray-300"></div>
                  </div>
                )
              )}
            </div>

            {/* Animation tracks */}
            <div className="relative">
              {selectedSlide.objects.map((obj, objectIndex) => (
                <div
                  key={obj.id}
                  className="h-16 border-b border-gray-200 relative">
                  {/* Track label */}
                  <div className="absolute left-0 top-0 w-32 h-full flex items-center px-2 bg-gray-50 border-r text-sm text-gray-700">
                    {obj.type}: {obj.id}
                  </div>

                  {/* Animation bars */}
                  <div className="ml-32 relative h-full">
                    {obj.animations.map((animation) => (
                      <AnimationBar
                        key={animation.id}
                        animation={animation}
                        slideId={selectedSlide.id}
                        objectId={obj.id}
                        totalDuration={totalDuration}
                        zoom={zoom}
                        currentTime={currentTime}
                        isPlaying={isPlaying}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Playhead */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-red-500 pointer-events-none z-10"
              style={{ left: `${currentTime * zoom}px` }}>
              <div className="absolute -top-1 -left-1 w-3 h-3 bg-red-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
