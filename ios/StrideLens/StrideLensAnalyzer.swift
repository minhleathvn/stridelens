import Foundation

/// STUB native module. Returns fake BlazePose keypoints.
/// Real AVAssetReader decode + MediaPipe / Core ML inference is not implemented.
@objc(StrideLensAnalyzer)
class StrideLensAnalyzer: NSObject {
  @objc static func requiresMainQueueSetup() -> Bool {
    false
  }

  @objc func analyzeClip(
    _ uri: String,
    resolver resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    if uri.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
      reject("E_URI", "analyzeClip requires a clip uri", nil)
      return
    }

    resolve([
      "stub": true,
      "stubReason":
        "FAKE keypoints: StrideLensAnalyzer is a skeleton stub and does not run pose inference",
      "frames": Self.fakeFrames(),
    ])
  }

  private static let keypointNames: [String] = [
    "nose",
    "left_eye_inner",
    "left_eye",
    "left_eye_outer",
    "right_eye_inner",
    "right_eye",
    "right_eye_outer",
    "left_ear",
    "right_ear",
    "mouth_left",
    "mouth_right",
    "left_shoulder",
    "right_shoulder",
    "left_elbow",
    "right_elbow",
    "left_wrist",
    "right_wrist",
    "left_pinky",
    "right_pinky",
    "left_index",
    "right_index",
    "left_thumb",
    "right_thumb",
    "left_hip",
    "right_hip",
    "left_knee",
    "right_knee",
    "left_ankle",
    "right_ankle",
    "left_heel",
    "right_heel",
    "left_foot_index",
    "right_foot_index",
  ]

  private static func fakeFrames() -> [[[String: Any]]] {
    (0..<3).map { frameIndex in
      keypointNames.enumerated().map { keypointIndex, name in
        [
          "name": name,
          "x": 100.0 + Double(keypointIndex) + Double(frameIndex),
          "y": 200.0 + Double(keypointIndex),
          "z": 0.0,
          "visibility": 0.99,
        ]
      }
    }
  }
}
