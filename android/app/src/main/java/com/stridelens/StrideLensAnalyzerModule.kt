package com.stridelens

import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.WritableArray

/**
 * STUB native module. Returns fake BlazePose keypoints.
 * Real decode + MediaPipe / LiteRT inference is not implemented.
 */
class StrideLensAnalyzerModule(
  reactContext: ReactApplicationContext,
) : ReactContextBaseJavaModule(reactContext) {

  override fun getName(): String = NAME

  @ReactMethod
  fun analyzeClip(uri: String, promise: Promise) {
    if (uri.isBlank()) {
      promise.reject("E_URI", "analyzeClip requires a clip uri")
      return
    }

    val result = Arguments.createMap()
    result.putBoolean("stub", true)
    result.putString(
      "stubReason",
      "FAKE keypoints: StrideLensAnalyzer is a skeleton stub and does not run pose inference",
    )
    result.putArray("frames", fakeFrames())
    promise.resolve(result)
  }

  private fun fakeFrames(): WritableArray {
    val frames = Arguments.createArray()
    for (frameIndex in 0 until FAKE_FRAME_COUNT) {
      val keypoints = Arguments.createArray()
      for (keypointIndex in KEYPOINT_NAMES.indices) {
        val point = Arguments.createMap()
        point.putString("name", KEYPOINT_NAMES[keypointIndex])
        point.putDouble("x", 100.0 + keypointIndex + frameIndex)
        point.putDouble("y", 200.0 + keypointIndex)
        point.putDouble("z", 0.0)
        point.putDouble("visibility", 0.99)
        keypoints.pushMap(point)
      }
      frames.pushArray(keypoints)
    }
    return frames
  }

  companion object {
    const val NAME = "StrideLensAnalyzer"
    private const val FAKE_FRAME_COUNT = 3

    private val KEYPOINT_NAMES =
      arrayOf(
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
      )
  }
}
