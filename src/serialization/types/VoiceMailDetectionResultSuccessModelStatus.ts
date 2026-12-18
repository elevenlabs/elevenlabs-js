import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceMailDetectionResultSuccessModelStatus } from '../../api/types/VoiceMailDetectionResultSuccessModelStatus';

export const VoiceMailDetectionResultSuccessModelStatus: core.serialization.Schema<
  VoiceMailDetectionResultSuccessModelStatus.Raw,
  ElevenLabs.VoiceMailDetectionResultSuccessModelStatus
> = voiceMailDetectionResultSuccessModelStatus;

export declare namespace VoiceMailDetectionResultSuccessModelStatus {
  export type Raw = 'success';
}
