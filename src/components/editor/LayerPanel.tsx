"use client";

import { Eye, EyeOff, Trash2, Plus } from "lucide-react";
import { Slide } from "@/types";
import { useAnimationStore } from "@/store/animationStore";

interface LayerPanelProps {
  // slide: Slide;
  selectedSlideIndex: number;
}

export const LayerPanel: React.FC<LayerPanelProps> = ({
  // slide,
  selectedSlideIndex,
}) => {
  const { data, updateSlide } = useAnimationStore();
  const slide = data.slides[selectedSlideIndex];

  if (!slide) return null;
  const handleToggleObjectVisibility = (objectId: string, visible: boolean) => {
    const updatedObjects = slide.objects.map((obj) =>
      obj.id === objectId
        ? {
            ...obj,
            style: { ...obj.style, display: visible ? "block" : "none" },
          }
        : obj
    );

    updateSlide(slide.id, {
      objects: updatedObjects,
    });
  };

  const handleDeleteObject = (objectId: string) => {
    const updatedObjects = slide.objects.filter((obj) => obj.id !== objectId);
    updateSlide(slide.id, {
      objects: updatedObjects,
    });
  };

  const handleAddObject = () => {
    const newObjectId = `obj-${Date.now()}`;
    const newObject = {
      id: newObjectId,
      type: "text" as const,
      content: "New Object",
      position: {
        x: 100 + slide.objects.length * 20,
        y: 100 + slide.objects.length * 20,
      },
      size: { width: 200, height: 50 },
      style: {
        fontSize: "16px",
        color: "#000000",
      },
      animations: [],
    };

    updateSlide(slide.id, {
      objects: [...slide.objects, newObject],
    });
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-700">Layers</h3>
        <button
          onClick={handleAddObject}
          className="p-1 rounded hover:bg-gray-200 transition-colors"
          title="Add new object">
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-1">
        {/* Slide transition info */}
        <div className="p-2 bg-blue-50 rounded text-xs">
          <div className="font-medium text-blue-800">Transition</div>
          <div className="text-blue-600">{slide.transition.type}</div>
        </div>

        {/* Objects */}
        {slide.objects.map((obj, index) => {
          const isVisible = obj.style?.display !== "none";

          return (
            <div
              key={obj.id}
              className="flex items-center justify-between p-2 bg-gray-50 rounded hover:bg-gray-100 transition-colors overflow-y-scroll">
              <div className="flex items-center space-x-2 flex-1 min-w-0">
                <button
                  onClick={() =>
                    handleToggleObjectVisibility(obj.id, !isVisible)
                  }
                  className="p-1 rounded hover:bg-gray-200 transition-colors"
                  title={isVisible ? "Hide object" : "Show object"}>
                  {isVisible ? (
                    <Eye className="w-3 h-3" />
                  ) : (
                    <EyeOff className="w-3 h-3" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-800 truncate">
                    {obj.id}
                  </div>
                  <div className="text-xs text-gray-500 truncate">
                    {obj.type} • {obj.animations.length} animation
                    {obj.animations.length !== 1 ? "s" : ""}
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleDeleteObject(obj.id)}
                className="p-1 rounded hover:bg-red-100 hover:text-red-600 transition-colors"
                title="Delete object">
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          );
        })}
      </div>

      {slide.objects.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <div className="text-sm">No objects in this slide</div>
          <button
            onClick={handleAddObject}
            className="mt-2 text-xs text-blue-500 hover:text-blue-600 underline">
            Add your first object
          </button>
        </div>
      )}
    </div>
  );
};
