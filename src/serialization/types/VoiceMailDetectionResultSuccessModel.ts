import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  voiceMailDetectionResultSuccessModelRequest,
  voiceMailDetectionResultSuccessModelResponse,
} from '../../api/types/VoiceMailDetectionResultSuccessModel';
import type { VoiceMailDetectionResultSuccessModelStatus } from './VoiceMailDetectionResultSuccessModelStatus';

export const VoiceMailDetectionResultSuccessModel: core.serialization.Schema<
  VoiceMailDetectionResultSuccessModel.Raw,
  ElevenLabs.VoiceMailDetectionResultSuccessModel
> = voiceMailDetectionResultSuccessModelResponse;

export declare namespace VoiceMailDetectionResultSuccessModel {
  export interface Raw {
    status?: VoiceMailDetectionResultSuccessModelStatus.Raw | null;
    voicemail_message?: string | null;
    reason?: string | null;
  }
}
