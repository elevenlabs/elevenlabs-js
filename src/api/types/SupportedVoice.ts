import * as core from '../../core';
import { TtsModelFamily, ttsModelFamily } from './TtsModelFamily';
import {
  TtsOptimizeStreamingLatency,
  ttsOptimizeStreamingLatency,
} from './TtsOptimizeStreamingLatency';

export interface SupportedVoice {
  label: string;
  voiceId: string;
  description?: string;
  language?: string;
  modelFamily?: TtsModelFamily;
  optimizeStreamingLatency?: TtsOptimizeStreamingLatency;
  stability?: number;
  speed?: number;
  similarityBoost?: number;
  cloneStrength?: number;
  gainDb?: number;
}
/**
 * zurg schema for the SupportedVoice model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const supportedVoice: core.serialization.Schema<any, SupportedVoice> =
  core.serialization.object({
    label: core.serialization.string(),
    voiceId: core.serialization.property('voice_id', core.serialization.string()),
    description: core.serialization.string().optional(),
    language: core.serialization.string().optional(),
    modelFamily: core.serialization.property(
      'model_family',
      core.serialization.lazy(() => ttsModelFamily).optional(),
    ),
    optimizeStreamingLatency: core.serialization.property(
      'optimize_streaming_latency',
      core.serialization.lazy(() => ttsOptimizeStreamingLatency).optional(),
    ),
    stability: core.serialization.number().optional(),
    speed: core.serialization.number().optional(),
    similarityBoost: core.serialization.property(
      'similarity_boost',
      core.serialization.number().optional(),
    ),
    cloneStrength: core.serialization.property(
      'clone_strength',
      core.serialization.number().optional(),
    ),
    gainDb: core.serialization.property('gain_db', core.serialization.number().optional()),
  });
export const supportedVoiceResponse = supportedVoice;
export const supportedVoiceRequest = supportedVoice;
