import * as core from '../../core';
import {
  VoiceMailDetectionResultSuccessModelStatus,
  voiceMailDetectionResultSuccessModelStatus,
} from './VoiceMailDetectionResultSuccessModelStatus';

export interface VoiceMailDetectionResultSuccessModel {
  status?: VoiceMailDetectionResultSuccessModelStatus;
  voicemailMessage?: string;
  reason?: string;
}
/**
 * zurg schema for the VoiceMailDetectionResultSuccessModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceMailDetectionResultSuccessModel: core.serialization.Schema<
  any,
  VoiceMailDetectionResultSuccessModel
> = core.serialization.object({
  status: core.serialization.lazy(() => voiceMailDetectionResultSuccessModelStatus).optional(),
  voicemailMessage: core.serialization.property(
    'voicemail_message',
    core.serialization.string().optional(),
  ),
  reason: core.serialization.string().optional(),
});
export const voiceMailDetectionResultSuccessModelResponse = voiceMailDetectionResultSuccessModel;
export const voiceMailDetectionResultSuccessModelRequest = voiceMailDetectionResultSuccessModel;
