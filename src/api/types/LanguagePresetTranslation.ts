import * as core from '../../core';

export interface LanguagePresetTranslation {
  sourceHash: string;
  text: string;
}
/**
 * zurg schema for the LanguagePresetTranslation model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const languagePresetTranslation: core.serialization.Schema<any, LanguagePresetTranslation> =
  core.serialization.object({
    sourceHash: core.serialization.property('source_hash', core.serialization.string()),
    text: core.serialization.string(),
  });
export const languagePresetTranslationResponse = languagePresetTranslation;
export const languagePresetTranslationRequest = languagePresetTranslation;
