/** BlazePose landmark count, including heel and toe. */
export const BLAZEPOSE_KEYPOINT_COUNT = 33;

/**
 * MediaPipe BlazePose landmark names in model index order.
 * Apache-2.0 pose model; this list is names only, not weights.
 */
export const BLAZEPOSE_KEYPOINT_NAMES = [
  'nose',
  'left_eye_inner',
  'left_eye',
  'left_eye_outer',
  'right_eye_inner',
  'right_eye',
  'right_eye_outer',
  'left_ear',
  'right_ear',
  'mouth_left',
  'mouth_right',
  'left_shoulder',
  'right_shoulder',
  'left_elbow',
  'right_elbow',
  'left_wrist',
  'right_wrist',
  'left_pinky',
  'right_pinky',
  'left_index',
  'right_index',
  'left_thumb',
  'right_thumb',
  'left_hip',
  'right_hip',
  'left_knee',
  'right_knee',
  'left_ankle',
  'right_ankle',
  'left_heel',
  'right_heel',
  'left_foot_index',
  'right_foot_index',
] as const;

export type BlazePoseKeypointName = (typeof BLAZEPOSE_KEYPOINT_NAMES)[number];

/** One pose landmark in image (or world) coordinates. */
export interface Keypoint {
  name: string;
  x: number;
  y: number;
  z: number;
  visibility: number;
}

/** All landmarks for one detected pose. */
export type Keypoints = Keypoint[];

/** One decoded analysis frame after pose inference. */
export interface Frame {
  index: number;
  timestampMs: number;
  keypoints: Keypoints;
}

export type GaitEventType = 'foot_strike' | 'toe_off' | 'midstance';

export type BodySide = 'left' | 'right';

/** A gait event detected from a keypoint sequence. */
export interface GaitEvent {
  type: GaitEventType;
  frameIndex: number;
  timestampMs: number;
  side: BodySide;
}

/**
 * v1 running-form metrics.
 * Values are null until the corresponding pipeline stage exists.
 */
export interface Metrics {
  cadenceSpm: number | null;
  trunkLeanDeg: number | null;
  shinAngleAtFootStrikeDeg: number | null;
  verticalOscillationPx: number | null;
  verticalOscillationM: number | null;
}
