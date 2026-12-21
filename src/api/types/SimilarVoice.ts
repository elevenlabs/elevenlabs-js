import * as core from '../../core';
import { VoiceCategory, voiceCategory } from './VoiceCategory';

export interface SimilarVoice {
  voiceId: string;
  name: string;
  category: VoiceCategory;
  description?: string;
  previewUrl?: string;
}
/**
 * zurg schema for the SimilarVoice model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const similarVoice: core.serialization.Schema<any, SimilarVoice> = core.serialization.object(
  {
    voiceId: core.serialization.property('voice_id', core.serialization.string()),
    name: core.serialization.string(),
    category: core.serialization.lazy(() => voiceCategory),
    description: core.serialization.string().optional(),
    previewUrl: core.serialization.property('preview_url', core.serialization.string().optional()),
  },
);
export const similarVoiceResponse = similarVoice;
export const similarVoiceRequest = similarVoice;
