import * as core from '../../core';

export interface VerifiedVoiceLanguageResponseModel {
  /** The language of the voice. */
  language: string;
  /** The voice's model ID. */
  modelId: string;
  /** The voice's accent, if applicable. */
  accent?: string;
  /** The voice's locale, if applicable. */
  locale?: string;
  /** The voice's preview URL, if applicable. */
  previewUrl?: string;
}
/**
 * zurg schema for the VerifiedVoiceLanguageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const verifiedVoiceLanguageResponseModel: core.serialization.Schema<
  any,
  VerifiedVoiceLanguageResponseModel
> = core.serialization.object({
  language: core.serialization.string(),
  modelId: core.serialization.property('model_id', core.serialization.string()),
  accent: core.serialization.string().optional(),
  locale: core.serialization.string().optional(),
  previewUrl: core.serialization.property('preview_url', core.serialization.string().optional()),
});
export const verifiedVoiceLanguageResponseModelResponse = verifiedVoiceLanguageResponseModel;
export const verifiedVoiceLanguageResponseModelRequest = verifiedVoiceLanguageResponseModel;
