import { NextRequest, NextResponse } from 'next/server';
import { AnimationData } from '@/types';
import { exportAnimationData, downloadAnimationData } from '@/utils/exportImport';

// Mock data for demonstration - in a real app, this would come from a store
const getMockAnimationData = (): AnimationData => ({
  version: '1.0.0',
  slides: [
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
          content: 'Exported Animation',
          position: { x: 100, y: 200 },
          size: { width: 400, height: 50 },
          style: {
            fontSize: '24px',
            color: '#000000',
          },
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
  ],
  timeline: {
    tracks: [
      {
        id: 'track-1',
        name: 'Main Content',
        animations: [],
      },
    ],
    totalDuration: 3000,
    currentTime: 0,
    isPlaying: false,
  },
});

export async function GET(request: NextRequest) {
  try {
    const animationData = getMockAnimationData();
    const jsonString = exportAnimationData(animationData);

    return new NextResponse(jsonString, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Content-Disposition': 'attachment; filename="animation-data.json"',
      },
    });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json(
      { error: 'Failed to export animation data' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const animationData = getMockAnimationData();
    const jsonString = exportAnimationData(animationData);

    return NextResponse.json({
      success: true,
      data: jsonString,
      filename: 'animation-data.json',
    });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json(
      { error: 'Failed to export animation data' },
      { status: 500 }
    );
  }
}
