import * as core from '../../core';

export const VoiceRecordingQuality = {
  Studio: 'studio',
  Good: 'good',
  Ok: 'ok',
  Poor: 'poor',
  Bad: 'bad',
} as const;

export type VoiceRecordingQuality =
  (typeof VoiceRecordingQuality)[keyof typeof VoiceRecordingQuality];

export const voiceRecordingQuality: core.serialization.Schema<any, VoiceRecordingQuality> =
  core.serialization.enum_(['studio', 'good', 'ok', 'poor', 'bad']);
