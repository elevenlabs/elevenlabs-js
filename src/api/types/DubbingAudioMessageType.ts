import * as core from '../../core';

export const DubbingAudioMessageType = {
  Audio: 'audio',
} as const;

export type DubbingAudioMessageType =
  (typeof DubbingAudioMessageType)[keyof typeof DubbingAudioMessageType];

export const dubbingAudioMessageType: core.serialization.Schema<any, DubbingAudioMessageType> =
  core.serialization.stringLiteral('audio');
