import {cadenceSpm} from '../src/cadence';
import {BLAZEPOSE_KEYPOINT_COUNT, BLAZEPOSE_KEYPOINT_NAMES} from '../src/types';

describe('cadenceSpm', () => {
  it('converts step count and duration to steps per minute', () => {
    expect(cadenceSpm(180, 60_000)).toBe(180);
    expect(cadenceSpm(90, 30_000)).toBe(180);
    expect(cadenceSpm(3, 1_000)).toBe(180);
  });

  it('rejects a non-positive duration', () => {
    expect(() => cadenceSpm(10, 0)).toThrow(/durationMs/);
  });
});

describe('BlazePose model constants', () => {
  it('lists 33 named landmarks including heel and toe', () => {
    expect(BLAZEPOSE_KEYPOINT_NAMES).toHaveLength(BLAZEPOSE_KEYPOINT_COUNT);
    expect(BLAZEPOSE_KEYPOINT_NAMES).toContain('left_heel');
    expect(BLAZEPOSE_KEYPOINT_NAMES).toContain('right_foot_index');
  });
});
