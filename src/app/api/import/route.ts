import { NextRequest, NextResponse } from 'next/server';
import { AnimationData } from '@/types';
import { importAnimationData, validateAnimationData } from '@/utils/exportImport';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { data } = body;

    if (!data || typeof data !== 'string') {
      return NextResponse.json(
        { error: 'Invalid request: missing or invalid data field' },
        { status: 400 }
      );
    }

    // Import and validate the animation data
    const animationData = importAnimationData(data);

    // Additional validation
    if (!validateAnimationData(animationData)) {
      return NextResponse.json(
        { error: 'Invalid animation data structure' },
        { status: 400 }
      );
    }

    // In a real application, you would save this to a database or store
    // For now, we'll just return success with the imported data
    return NextResponse.json({
      success: true,
      data: animationData,
      message: 'Animation data imported successfully',
    });

  } catch (error) {
    console.error('Import error:', error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid JSON format' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to import animation data' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  // GET method for import could be used to get import instructions or schema
  return NextResponse.json({
    message: 'Use POST method to import animation data',
    schema: {
      data: 'string (JSON string of animation data)',
    },
    example: {
      data: '{"version":"1.0.0","slides":[],"timeline":{}}',
    },
  });
}
