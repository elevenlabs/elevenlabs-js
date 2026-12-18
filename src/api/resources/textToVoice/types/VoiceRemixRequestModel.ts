import * as core from '../../../../core';
import {
  VoiceRemixRequestModelModelId,
  voiceRemixRequestModelModelId,
} from './VoiceRemixRequestModelModelId';
import { VoiceRemixRequestModel } from '../client/requests/VoiceRemixRequestModel';

export type { VoiceRemixRequestModel };
/**
 * zurg schema for the VoiceRemixRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceRemixRequestModel = core.serialization.object({
  voiceDescription: core.serialization.property('voice_description', core.serialization.string()),
  text: core.serialization.string().optional(),
  autoGenerateText: core.serialization.property(
    'auto_generate_text',
    core.serialization.boolean().optional(),
  ),
  loudness: core.serialization.number().optional(),
  seed: core.serialization.number().optional(),
  guidanceScale: core.serialization.property(
    'guidance_scale',
    core.serialization.number().optional(),
  ),
  streamPreviews: core.serialization.property(
    'stream_previews',
    core.serialization.boolean().optional(),
  ),
  remixingSessionId: core.serialization.property(
    'remixing_session_id',
    core.serialization.string().optional(),
  ),
  remixingSessionIterationId: core.serialization.property(
    'remixing_session_iteration_id',
    core.serialization.string().optional(),
  ),
  promptStrength: core.serialization.property(
    'prompt_strength',
    core.serialization.number().optional(),
  ),
  modelId: core.serialization.property(
    'model_id',
    core.serialization.lazy(() => voiceRemixRequestModelModelId).optional(),
  ),
});
export const voiceRemixRequestModelResponse = voiceRemixRequestModel;
export const voiceRemixRequestModelRequest = voiceRemixRequestModel;
