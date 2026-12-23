import React from 'react';
import {Composition} from 'remotion';
import {StickmanShortScene} from './StickmanShortScene';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="StickmanShort"
    component={StickmanShortScene}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={300}
    defaultProps={{
      shakeFrames: [45, 115, 210],
    }}
  />
);
