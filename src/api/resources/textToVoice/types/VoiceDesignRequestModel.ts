import * as core from '../../../../core';
import {
  VoiceDesignRequestModelModelId,
  voiceDesignRequestModelModelId,
} from './VoiceDesignRequestModelModelId';
import { VoiceDesignRequestModel } from '../client/requests/VoiceDesignRequestModel';

export type { VoiceDesignRequestModel };
/**
 * zurg schema for the VoiceDesignRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceDesignRequestModel = core.serialization.object({
  voiceDescription: core.serialization.property('voice_description', core.serialization.string()),
  modelId: core.serialization.property(
    'model_id',
    core.serialization.lazy(() => voiceDesignRequestModelModelId).optional(),
  ),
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
  shouldEnhance: core.serialization.property(
    'should_enhance',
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
  quality: core.serialization.number().optional(),
  referenceAudioBase64: core.serialization.property(
    'reference_audio_base64',
    core.serialization.string().optional(),
  ),
  promptStrength: core.serialization.property(
    'prompt_strength',
    core.serialization.number().optional(),
  ),
});
export const voiceDesignRequestModelResponse = voiceDesignRequestModel;
export const voiceDesignRequestModelRequest = voiceDesignRequestModel;
