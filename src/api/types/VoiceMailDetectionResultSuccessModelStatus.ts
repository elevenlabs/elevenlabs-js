import * as core from '../../core';

export const VoiceMailDetectionResultSuccessModelStatus = {
  Success: 'success',
} as const;

export type VoiceMailDetectionResultSuccessModelStatus =
  (typeof VoiceMailDetectionResultSuccessModelStatus)[keyof typeof VoiceMailDetectionResultSuccessModelStatus];

export const voiceMailDetectionResultSuccessModelStatus: core.serialization.Schema<
  any,
  VoiceMailDetectionResultSuccessModelStatus
> = core.serialization.stringLiteral('success');
