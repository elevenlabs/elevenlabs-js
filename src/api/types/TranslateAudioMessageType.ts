import * as core from '../../core';

export const TranslateAudioMessageType = {
  Audio: 'audio',
} as const;

export type TranslateAudioMessageType =
  (typeof TranslateAudioMessageType)[keyof typeof TranslateAudioMessageType];

export const translateAudioMessageType: core.serialization.Schema<any, TranslateAudioMessageType> =
  core.serialization.stringLiteral('audio');
