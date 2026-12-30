/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('../native/analyzeClip', () => ({
  ANALYZE_CLIP_IS_STUB: true,
  analyzeClip: jest.fn(async () => []),
}));

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
