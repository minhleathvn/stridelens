# Native modules

The native layer is limited to:

1. Decode frames from a recorded clip (`AVAssetReader` on iOS, `MediaExtractor` + `MediaCodec` on Android).
2. Run pose inference.
3. Read health data after a run.

It returns keypoint arrays to JavaScript and never returns raw frames.

## Current status (skeleton)

`analyzeClip(uri)` is a stub on both platforms. It returns **fake** BlazePose-shaped keypoints and sets `stub: true`. No clip is decoded and no model is loaded.

| Platform | Implementation |
| --- | --- |
| iOS | `ios/StrideLens/StrideLensAnalyzer.swift` |
| Android | `android/app/src/main/java/com/stridelens/StrideLensAnalyzerModule.kt` |
| JS | `native/analyzeClip.ts` |

Model weights (`*.task`, `*.tflite`, `*.mlmodel`, `*.mlpackage`, `*.onnx`) are downloaded at build time and must never be committed.
