# StrideLens

Open-source running-form analysis for iOS and Android. All analysis is designed to run on the phone: no video leaves the device, no cloud API, and the app is meant to work offline.

**Status: pre-alpha.** This repository currently contains the v1 project skeleton only. Real pose inference, watch import, live Bluetooth, LLM feedback, and store submission are not implemented.

Full product decisions live in [SPEC.md](SPEC.md).

## Privacy

- Capture and analysis stay on the device.
- The native layer returns keypoint arrays to JavaScript, never raw frames.
- Test clips (`*.mov`, `*.mp4`) and watch exports (`*.fit`) are gitignored and must not be committed.
- Pose model weights are downloaded at build time and must not be committed.

## Locked architecture (v1)

- React Native + TypeScript, bare / development build. Not Expo Go.
- Capture: [react-native-vision-camera](https://github.com/mrousavy/react-native-vision-camera) (wired in a later task).
- Two modes, kept separate:
  - Live preview ~30 fps: framing and a quick check only.
  - Real analysis after the run on a 10–15 s slow-motion clip at 60–120 fps, filmed from the side at 90°.
- Pose model: MediaPipe BlazePose (33 keypoints, including heel and toe, Apache-2.0), run in thin native modules.
- Shared TypeScript `core/` for smoothing, gait events, metric math, and `.FIT` parsing. Unit-testable on a laptop.
- Watch data after the run: Apple HealthKit, Android Health Connect, and `.FIT` import. Not live Bluetooth.

## v1 metrics

1. Cadence (steps/min), cross-checked against the watch.
2. Trunk lean.
3. Shin angle at foot strike (overstriding).
4. Vertical oscillation: pixels first, then scaled to meters using stride length from the watch.

## Repository layout

| Path | Role |
| --- | --- |
| `src/` | App UI |
| `native/` | JS `analyzeClip(uri)` interface |
| `ios/`, `android/` | Native stub modules (fake keypoints, clearly marked) |
| `core/` | Shared TypeScript models and pure functions |

`analyzeClip(uri)` currently returns **fake** BlazePose keypoints. The UI labels this as a stub.

## Requirements

- Node.js >= 22.11
- JDK 17+
- Android: Android Studio / SDK 37, emulator or device
- iOS: macOS, Xcode 26+, iOS 15.1+ simulator or device

This is a bare React Native app. Use a development build (`npm run android` / `npm run ios`). Do not use Expo Go.

## How to run

```sh
npm install
```

Start Metro:

```sh
npm start
```

In a second terminal:

### Android

Have an emulator running or a device connected, then:

```sh
npm run android
```

### iOS

On macOS, from the repo root:

```sh
npm run ios
```

New React Native apps use Swift Package Manager for iOS dependencies. If the first iOS setup looks incomplete, run `npx react-native spm add --deintegrate` and try again. CocoaPods remains available via `bundle install && cd ios && bundle exec pod install` if you switch off SPM.

## Checks

```sh
npm run lint
npm run typecheck
npm run test:core
```

`core` tests run on a laptop with Jest and do not need a phone.

## License

Apache-2.0. See [LICENSE](LICENSE). Do not add AGPL code or model weights (for example YOLO11-Pose).
