import { AnimationData } from "@/types";

// Export animation data to JSON
export const exportAnimationData = (data: AnimationData): string => {
  try {
    return JSON.stringify(data, null, 2);
  } catch (error) {
    throw new Error(`Failed to export animation data: ${error}`);
  }
};

// Import animation data from JSON
export const importAnimationData = (jsonString: string): AnimationData => {
  try {
    const data = JSON.parse(jsonString) as AnimationData;

    // Validate the imported data structure
    if (!data.slides || !Array.isArray(data.slides)) {
      throw new Error(
        "Invalid animation data: missing or invalid slides array"
      );
    }

    if (!data.timeline) {
      throw new Error("Invalid animation data: missing timeline");
    }

    if (!data.version) {
      throw new Error("Invalid animation data: missing version");
    }

    // Validate version compatibility (basic check)
    if (data.version !== "1.0.0") {
      console.warn(
        `Importing data from different version: ${data.version}. Current version: 1.0.0`
      );
    }

    return data;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("Invalid JSON format");
    }
    throw error;
  }
};

// Download animation data as JSON file
export const downloadAnimationData = (
  data: AnimationData,
  filename: string = "animation-data.json"
) => {
  const jsonString = exportAnimationData(data);
  const blob = new Blob([jsonString], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

// Read animation data from file input
export const readAnimationDataFromFile = (
  file: File
): Promise<AnimationData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const jsonString = event.target?.result as string;
        const data = importAnimationData(jsonString);
        resolve(data);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(new Error("Failed to read file"));
    };

    reader.readAsText(file);
  });
};

// Validate animation data structure
export const validateAnimationData = (data: any): data is AnimationData => {
  try {
    if (typeof data !== "object" || data === null) return false;

    if (!Array.isArray(data.slides)) return false;
    if (typeof data.timeline !== "object" || data.timeline === null)
      return false;
    if (typeof data.version !== "string") return false;

    // Basic validation of slides
    for (const slide of data.slides) {
      if (typeof slide !== "object" || slide === null) return false;
      if (typeof slide.id !== "string") return false;
      if (!Array.isArray(slide.objects)) return false;
      if (typeof slide.transition !== "object" || slide.transition === null)
        return false;
      if (typeof slide.duration !== "number") return false;
    }

    return true;
  } catch {
    return false;
  }
};

// Create a sample animation data for demo purposes
export const createSampleAnimationData = (): AnimationData => {
  return {
    version: "1.0.0",
    slides: [
      {
        id: "slide-demo-complete",
        duration: 12000,
        transition: {
          type: "fade",
          duration: 800,
          delay: 0,
          easing: "easeInOut",
        },
        objects: [
          // Title with fade in
          {
            id: "main-title",
            type: "text",
            content: "🎬 Complete Animation Demo",
            position: { x: 100, y: 100 },
            size: { width: 600, height: 60 },
            style: {
              fontSize: "2.5rem",
              fontWeight: "bold",
              color: "#ffffff",
              textAlign: "center",
              textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
            },
            animations: [
              {
                id: "title-fade-in",
                elementId: "main-title",
                animation: {
                  type: "fadeIn",
                  duration: 1000,
                  delay: 200,
                  easing: "easeOut",
                },
                startTime: 0,
                layer: 1,
              },
            ],
          },
          // Subtitle with fly in
          {
            id: "subtitle",
            type: "text",
            content: "All 14 animation types + transitions",
            position: { x: 100, y: 170 },
            size: { width: 600, height: 40 },
            style: {
              fontSize: "1.3rem",
              color: "#cccccc",
              textAlign: "center",
            },
            animations: [
              {
                id: "subtitle-fly-in",
                elementId: "subtitle",
                animation: {
                  type: "flyIn",
                  duration: 800,
                  delay: 800,
                  easing: "easeOutCubic",
                },
                startTime: 1000,
                layer: 2,
              },
            ],
          },
          // Basic animations showcase
          {
            id: "fade-demo",
            type: "text",
            content: "🌟 Fade",
            position: { x: 50, y: 250 },
            size: { width: 150, height: 35 },
            style: {
              fontSize: "1.2rem",
              fontWeight: "bold",
              color: "#4ecdc4",
              backgroundColor: "rgba(78,205,196,0.1)",
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #4ecdc4",
            },
            animations: [
              {
                id: "fade-anim",
                elementId: "fade-demo",
                animation: {
                  type: "fadeIn",
                  duration: 600,
                  delay: 0,
                  easing: "easeOut",
                },
                startTime: 2000,
                layer: 3,
              },
            ],
          },
          {
            id: "zoom-demo",
            type: "text",
            content: "🔍 Zoom",
            position: { x: 220, y: 250 },
            size: { width: 150, height: 35 },
            style: {
              fontSize: "1.2rem",
              fontWeight: "bold",
              color: "#ffe66d",
              backgroundColor: "rgba(255,230,109,0.1)",
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #ffe66d",
            },
            animations: [
              {
                id: "zoom-anim",
                elementId: "zoom-demo",
                animation: {
                  type: "zoomIn",
                  duration: 500,
                  delay: 0,
                  easing: "easeOutBack",
                },
                startTime: 2700,
                layer: 4,
              },
            ],
          },
          {
            id: "bounce-demo",
            type: "text",
            content: "🏀 Bounce",
            position: { x: 390, y: 250 },
            size: { width: 150, height: 35 },
            style: {
              fontSize: "1.2rem",
              fontWeight: "bold",
              color: "#ff6b6b",
              backgroundColor: "rgba(255,107,107,0.1)",
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #ff6b6b",
            },
            animations: [
              {
                id: "bounce-anim",
                elementId: "bounce-demo",
                animation: {
                  type: "bounceIn",
                  duration: 700,
                  delay: 0,
                  easing: "easeOutBounce",
                },
                startTime: 3300,
                layer: 5,
              },
            ],
          },
          {
            id: "spin-demo",
            type: "text",
            content: "🌀 Spin",
            position: { x: 560, y: 250 },
            size: { width: 150, height: 35 },
            style: {
              fontSize: "1.2rem",
              fontWeight: "bold",
              color: "#dda0dd",
              backgroundColor: "rgba(221,160,221,0.1)",
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #dda0dd",
            },
            animations: [
              {
                id: "spin-anim",
                elementId: "spin-demo",
                animation: {
                  type: "spin",
                  duration: 2000,
                  delay: 0,
                  easing: "linear",
                  repeat: -1,
                },
                startTime: 4100,
                layer: 6,
              },
            ],
          },
          // Second row - Rare animations
          {
            id: "shake-demo",
            type: "text",
            content: "🎯 SHAKE",
            position: { x: 50, y: 310 },
            size: { width: 150, height: 35 },
            style: {
              fontSize: "1.2rem",
              fontWeight: "bold",
              color: "#ff6b6b",
              backgroundColor: "rgba(255,107,107,0.1)",
              padding: "8px",
              borderRadius: "6px",
              border: "2px solid #ff6b6b",
            },
            animations: [
              {
                id: "shake-anim",
                elementId: "shake-demo",
                animation: {
                  type: "shake",
                  duration: 800,
                  delay: 0,
                  easing: "linear",
                },
                startTime: 5000,
                layer: 7,
              },
            ],
          },
          {
            id: "jello-demo",
            type: "text",
            content: "🫨 JELLO",
            position: { x: 220, y: 310 },
            size: { width: 150, height: 35 },
            style: {
              fontSize: "1.2rem",
              fontWeight: "bold",
              color: "#4ecdc4",
              backgroundColor: "rgba(78,205,196,0.1)",
              padding: "8px",
              borderRadius: "6px",
              border: "2px solid #4ecdc4",
            },
            animations: [
              {
                id: "jello-anim",
                elementId: "jello-demo",
                animation: {
                  type: "jello",
                  duration: 1000,
                  delay: 0,
                  easing: "easeOutElastic",
                },
                startTime: 5900,
                layer: 8,
              },
            ],
          },
          {
            id: "elastic-demo",
            type: "text",
            content: "🏀 ELASTIC",
            position: { x: 390, y: 310 },
            size: { width: 150, height: 35 },
            style: {
              fontSize: "1.2rem",
              fontWeight: "bold",
              color: "#ffe66d",
              backgroundColor: "rgba(255,230,109,0.1)",
              padding: "8px",
              borderRadius: "6px",
              border: "2px solid #ffe66d",
            },
            animations: [
              {
                id: "elastic-anim",
                elementId: "elastic-demo",
                animation: {
                  type: "elastic",
                  duration: 1200,
                  delay: 0,
                  easing: "easeOutElastic",
                },
                startTime: 7000,
                layer: 9,
              },
            ],
          },
          {
            id: "swing-demo",
            type: "text",
            content: "🎪 SWING",
            position: { x: 560, y: 310 },
            size: { width: 150, height: 35 },
            style: {
              fontSize: "1.2rem",
              fontWeight: "bold",
              color: "#a8e6cf",
              backgroundColor: "rgba(168,230,207,0.1)",
              padding: "8px",
              borderRadius: "6px",
              border: "2px solid #a8e6cf",
            },
            animations: [
              {
                id: "swing-anim",
                elementId: "swing-demo",
                animation: {
                  type: "swing",
                  duration: 2000,
                  delay: 0,
                  easing: "easeOutCubic",
                },
                startTime: 8300,
                layer: 10,
              },
            ],
          },
          // Special effects
          {
            id: "typewriter-demo",
            type: "text",
            content: "⌨️ Typewriter Effect",
            position: { x: 200, y: 380 },
            size: { width: 400, height: 35 },
            style: {
              fontSize: "1.3rem",
              fontWeight: "bold",
              color: "#87ceeb",
              textAlign: "center",
            },
            animations: [
              {
                id: "typewriter-anim",
                elementId: "typewriter-demo",
                animation: {
                  type: "typewriter",
                  duration: 2500,
                  delay: 0,
                  easing: "linear",
                },
                startTime: 9500,
                layer: 11,
              },
            ],
          },
          {
            id: "pulse-demo",
            type: "text",
            content: "💓 Continuous Pulse",
            position: { x: 250, y: 430 },
            size: { width: 300, height: 35 },
            style: {
              fontSize: "1.2rem",
              fontWeight: "bold",
              color: "#ff9999",
              backgroundColor: "rgba(255,153,153,0.1)",
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #ff9999",
              textAlign: "center",
            },
            animations: [
              {
                id: "pulse-anim",
                elementId: "pulse-demo",
                animation: {
                  type: "pulse",
                  duration: 1500,
                  delay: 0,
                  easing: "easeInOut",
                  repeat: -1,
                },
                startTime: 10500,
                layer: 12,
              },
            ],
          },
          // Instructions
          {
            id: "instructions",
            type: "text",
            content:
              "🎮 Try the Timeline Editor at /editor to edit these animations!",
            position: { x: 150, y: 480 },
            size: { width: 500, height: 30 },
            style: {
              fontSize: "1rem",
              color: "#ffffff",
              textAlign: "center",
              backgroundColor: "rgba(0,255,136,0.1)",
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #00ff88",
            },
            animations: [
              {
                id: "instructions-fade",
                elementId: "instructions",
                animation: {
                  type: "fadeIn",
                  duration: 800,
                  delay: 0,
                  easing: "easeOut",
                },
                startTime: 11000,
                layer: 13,
              },
            ],
          },
        ],
      },
    ],
    timeline: {
      tracks: [
        {
          id: "track-main",
          name: "Main Content",
          animations: [],
        },
        {
          id: "track-basic",
          name: "Basic Animations",
          animations: [],
        },
        {
          id: "track-rare",
          name: "Rare Effects",
          animations: [],
        },
        {
          id: "track-special",
          name: "Special Effects",
          animations: [],
        },
      ],
      totalDuration: 12000,
      currentTime: 0,
      isPlaying: false,
    },
  };
};
