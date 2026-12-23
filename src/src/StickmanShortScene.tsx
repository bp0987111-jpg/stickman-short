import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type StickmanShortSceneProps = {
  strokeColor?: string;
  accentColor?: string;
  bgColor?: string;
  walkSpeed?: number;
  audioSrc?: string;
  shakeFrames?: number[];
};

export const StickmanShortScene: React.FC<StickmanShortSceneProps> = ({
  strokeColor = '#f8fafc',
  accentColor = '#38bdf8',
  bgColor = '#090b10',
  walkSpeed = 0.34,
  audioSrc,
  shakeFrames = [45, 115],
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const phase = frame * walkSpeed;
  const legSwing = Math.sin(phase) * 30;
  const armSwing = Math.sin(phase + Math.PI) * 26;
  const walkBobY = Math.abs(Math.cos(phase)) * -10;

  const talkPulse = Math.abs(Math.sin(frame * 0.42));
  const headTilt = Math.sin(frame * 0.14) * 5;
  const headRadius = 38 + talkPulse * 3.5;

  const travelX = interpolate(frame % 240, [0, 120, 240], [-180, 180, -180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeShake = shakeFrames.reduce((acc, hitFrame) => {
    const dist = frame - hitFrame;
    if (dist < 0 || dist > 10) return acc;
    const decay = 1 - dist / 10;
    return Math.max(acc, decay);
  }, 0);

  const shakeX = activeShake > 0 ? Math.sin(frame * 2.8) * 14 * activeShake : 0;
  const shakeY = activeShake > 0 ? Math.cos(frame * 3.4) * 10 * activeShake : 0;

  const orbFloatY = Math.sin(frame * 0.12) * 16;
  const orbScale = 0.92 + ((frame % fps) / fps) * 0.12;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {audioSrc ? <Audio src={staticFile(audioSrc)} /> : null}

      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transform: `translate3d(${shakeX}px, ${shakeY}px, 0)`,
        }}
      >
        <svg
          width={960}
          height={1560}
          viewBox="-480 -780 960 1560"
          style={{overflow: 'visible'}}
        >
          <defs>
            <radialGradient id="stickGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accentColor} stopOpacity="0.22" />
              <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx={travelX} cy={-40} r={280} fill="url(#stickGlow)" />

          <line
            x1={-420}
            y1={240}
            x2={420}
            y2={240}
            stroke="rgba(248, 250, 252, 0.24)"
            strokeWidth={5}
            strokeLinecap="round"
          />

          <g transform={`translate(${travelX + 150}, ${-240 + orbFloatY})`}>
            <circle
              cx={0}
              cy={0}
              r={34 * orbScale}
              fill="none"
              stroke={accentColor}
              strokeWidth={5}
              opacity={0.75}
            />
            <circle cx={0} cy={0} r={9} fill={accentColor} />
          </g>

          <g transform={`translate(${travelX}, ${walkBobY})`}>
            <line
              x1={0}
              y1={-75}
              x2={-armSwing * 1.65}
              y2={12}
              stroke="rgba(248, 250, 252, 0.45)"
              strokeWidth={11}
              strokeLinecap="round"
            />
            <line
              x1={0}
              y1={65}
              x2={-legSwing * 1.75}
              y2={235}
              stroke="rgba(248, 250, 252, 0.45)"
              strokeWidth={12}
              strokeLinecap="round"
            />
            <line
              x1={0}
              y1={-118}
              x2={0}
              y2={65}
              stroke={strokeColor}
              strokeWidth={13}
              strokeLinecap="round"
            />
            <line
              x1={0}
              y1={65}
              x2={legSwing * 1.75}
              y2={235}
              stroke={strokeColor}
              strokeWidth={13}
              strokeLinecap="round"
            />
            <line
              x1={0}
              y1={-75}
              x2={armSwing * 1.65}
              y2={-22 - talkPulse * 24}
              stroke={strokeColor}
              strokeWidth={12}
              strokeLinecap="round"
            />
            <g transform={`translate(0, -168) rotate(${headTilt})`}>
              <circle
                cx={0}
                cy={0}
                r={headRadius}
                fill={bgColor}
                stroke={strokeColor}
                strokeWidth={12}
              />
              <circle cx={14} cy={-4} r={6} fill={accentColor} />
            </g>
          </g>
        </svg>
      </div>
    </AbsoluteFill>
  );
};
