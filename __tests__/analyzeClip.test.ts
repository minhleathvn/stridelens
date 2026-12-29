/**
 * @format
 */

import {ANALYZE_CLIP_IS_STUB, analyzeClip, createFakeKeypoints} from '../native/analyzeClip';
import {BLAZEPOSE_KEYPOINT_COUNT} from '@stridelens/core';

describe('analyzeClip stub', () => {
  it('is clearly marked as a stub', () => {
    expect(ANALYZE_CLIP_IS_STUB).toBe(true);
  });

  it('returns fake BlazePose keypoints when the native module is unlinked', async () => {
    const frames = await analyzeClip('stub://clip');
    expect(frames.length).toBeGreaterThan(0);
    expect(frames[0]).toHaveLength(BLAZEPOSE_KEYPOINT_COUNT);
    expect(frames[0][29].name).toBe('left_heel');
    expect(frames[0][31].name).toBe('left_foot_index');
  });

  it('builds 33 fake landmarks per frame', () => {
    const frames = createFakeKeypoints(2);
    expect(frames).toHaveLength(2);
    expect(frames[1]).toHaveLength(33);
  });
});
