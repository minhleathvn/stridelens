# StrideLens: AI running form app

## Goal

Open-source running-form analysis app for iOS and Android.
All analysis runs on the phone. No video leaves the device,
no cloud API, works offline.

## Locked decisions

- React Native + TypeScript, development build / bare workflow.
  Must **not** depend on Expo Go.
- Capture: `react-native-vision-camera`.
- Two modes, kept separate:
  - Live preview ~30 fps: framing and quick check only.
  - Real analysis **after** the run on a 10 to 15 s slow-motion clip,
    60 to 120 fps, filmed from the side at 90 degrees.
- Pose model: start with MediaPipe BlazePose (33 keypoints,
  includes heel and toe, Apache 2.0). Run it in thin native modules
  (Swift: MediaPipe Tasks Vision / Core ML; Kotlin: MediaPipe / LiteRT).
- Native layer only does: decode frames from the recorded clip
  (`AVAssetReader` / `MediaExtractor` + `MediaCodec`), run inference,
  read health data. It returns keypoint arrays to JS, never raw frames.
- Shared TypeScript core (one implementation for both platforms):
  smoothing filters, gait event detection, metric math, `.FIT` parsing.
  Must be unit-testable on a laptop without a phone.
- Watch data after the run, not live Bluetooth:
  Apple HealthKit, Android Health Connect, `.FIT` file import.
- License: Apache-2.0. Do not add AGPL code or model weights
  (e.g. YOLO11-Pose).

## v1 metrics

1. Cadence (steps/min), cross-checked against the watch.
2. Trunk lean.
3. Shin angle at foot strike (overstriding).
4. Vertical oscillation: pixels first, scaled to meters using
   stride length from the watch.

## First task: project skeleton only

- Init the RN TypeScript app (iOS + Android) that builds and runs
  on simulator/emulator.
- Folder layout: app UI, native modules, shared `core/` package.
- Stub native module interface `analyzeClip(uri) -> Keypoints[]`
  (stub may return fake data, clearly marked).
- `core/` with typed models (`Keypoint`, `Frame`, `GaitEvent`, `Metrics`)
  and Jest tests for at least one pure function.
- LICENSE (Apache-2.0), README (goal, privacy stance, status: pre-alpha).
- `.gitignore`: RN defaults plus
  `*.mov` `*.mp4` `*.fit` `*.task` `*.tflite` `*.mlmodel` `*.mlpackage` `*.onnx` `.env`
  Model weights are downloaded at build time, never committed.
- CI that runs lint, typecheck and core tests.

## Done when

App launches on both platforms, `core` tests pass in CI,
no video or model files are committed, README explains how to run it.

## Out of scope for now

Real pose inference, live BLE streaming, LLM feedback,
store submission.

## Current status

**Pre-alpha.** The repository currently implements the first task
(project skeleton) only. See [README.md](README.md) for how to run it.
