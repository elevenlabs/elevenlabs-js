import * as core from '../../core';

export const VoiceReferenceType = {
  Voice: 'voice',
} as const;

export type VoiceReferenceType = (typeof VoiceReferenceType)[keyof typeof VoiceReferenceType];

export const voiceReferenceType: core.serialization.Schema<any, VoiceReferenceType> =
  core.serialization.stringLiteral('voice');
