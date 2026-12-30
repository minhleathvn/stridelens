/**
 * StrideLens skeleton UI.
 * Analysis currently returns clearly marked fake keypoints from the native stub.
 *
 * @format
 */

import React, {useState} from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import {SafeAreaProvider, useSafeAreaInsets} from 'react-native-safe-area-context';
import {BLAZEPOSE_KEYPOINT_COUNT} from '@stridelens/core';
import {ANALYZE_CLIP_IS_STUB, analyzeClip} from '../native/analyzeClip';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <HomeScreen />
    </SafeAreaProvider>
  );
}

function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [status, setStatus] = useState('Ready. Pose inference is not wired yet.');
  const [frameCount, setFrameCount] = useState<number | null>(null);

  const onRunStub = async () => {
    setStatus('Calling stub analyzeClip…');
    try {
      const frames = await analyzeClip('stub://sample-clip');
      setFrameCount(frames.length);
      const keypoints = frames[0]?.length ?? 0;
      setStatus(
        `Stub returned ${frames.length} frames × ${keypoints} keypoints (BlazePose expects ${BLAZEPOSE_KEYPOINT_COUNT}).`,
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setStatus(`Stub analyzeClip failed: ${message}`);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        {paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24},
      ]}>
      <Text style={styles.title}>StrideLens</Text>
      <Text style={styles.badge}>pre-alpha</Text>
      <Text style={styles.body}>
        On-device running-form analysis. Video never leaves the phone. This
        build is a project skeleton: live capture, real pose inference, watch
        import, and metric math after a run are not implemented yet.
      </Text>
      {ANALYZE_CLIP_IS_STUB ? (
        <View style={styles.stubBanner}>
          <Text style={styles.stubTitle}>STUB native module</Text>
          <Text style={styles.stubBody}>
            analyzeClip(uri) returns fake BlazePose keypoints. No frames are
            decoded and no model is loaded.
          </Text>
        </View>
      ) : null}
      <Pressable
        accessibilityRole="button"
        onPress={onRunStub}
        style={styles.button}>
        <Text style={styles.buttonLabel}>Run stub analyzeClip</Text>
      </Pressable>
      <Text style={styles.status}>{status}</Text>
      {frameCount !== null ? (
        <Text style={styles.meta}>Last stub frame count: {frameCount}</Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#1f4d3a',
    color: '#e8fff4',
    overflow: 'hidden',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  body: {
    fontSize: 16,
    lineHeight: 22,
  },
  stubBanner: {
    backgroundColor: '#fff4d6',
    borderColor: '#c48a00',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    gap: 4,
  },
  stubTitle: {
    fontWeight: '700',
    color: '#6a4b00',
  },
  stubBody: {
    color: '#6a4b00',
  },
  button: {
    backgroundColor: '#1f4d3a',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonLabel: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
  status: {
    fontSize: 15,
    lineHeight: 21,
  },
  meta: {
    fontSize: 13,
    color: '#555555',
  },
});

export default App;
