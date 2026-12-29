/**
 * JS interface for the native pose-analysis module.
 *
 * Native implementations currently return FAKE keypoints. Real MediaPipe
 * inference is out of scope for this skeleton.
 */

import {NativeModules} from 'react-native';
import {
  BLAZEPOSE_KEYPOINT_COUNT,
  BLAZEPOSE_KEYPOINT_NAMES,
  type Keypoint,
  type Keypoints,
} from '@stridelens/core';

export const ANALYZE_CLIP_IS_STUB = true;

type NativeAnalyzeResult = {
  stub: boolean;
  stubReason?: string;
  frames: Keypoints[];
};

type StrideLensAnalyzerNative = {
  analyzeClip(uri: string): Promise<NativeAnalyzeResult>;
};

const nativeModule = NativeModules.StrideLensAnalyzer as
  | StrideLensAnalyzerNative
  | undefined;

/**
 * Analyze a recorded clip and return one BlazePose keypoint set per frame.
 *
 * STUB: returns fake data, clearly marked. Never returns raw frames.
 */
export async function analyzeClip(uri: string): Promise<Keypoints[]> {
  if (!uri) {
    throw new Error('analyzeClip requires a clip uri');
  }

  if (nativeModule?.analyzeClip) {
    const result = await nativeModule.analyzeClip(uri);
    if (!result?.stub) {
      throw new Error(
        'Native analyzeClip did not mark its result as stub data',
      );
    }
    return result.frames;
  }

  // Laptop / Jest fallback when the native binary is not linked.
  return createFakeKeypoints();
}

/** FAKE BlazePose frames used by tests and the unlinked JS fallback. */
export function createFakeKeypoints(frameCount = 3): Keypoints[] {
  return Array.from({length: frameCount}, (_unusedFrame, frameIndex) =>
    Array.from({length: BLAZEPOSE_KEYPOINT_COUNT}, (_unused, keypointIndex) => {
      const point: Keypoint = {
        name: BLAZEPOSE_KEYPOINT_NAMES[keypointIndex],
        x: 100 + keypointIndex + frameIndex,
        y: 200 + keypointIndex,
        z: 0,
        visibility: 0.99,
      };
      return point;
    }),
  );
}
