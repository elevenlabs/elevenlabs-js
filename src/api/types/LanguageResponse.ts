import * as core from '../../core';

export interface LanguageResponse {
  /** The unique identifier of the language. */
  languageId: string;
  /** The name of the language. */
  name: string;
}
/**
 * zurg schema for the LanguageResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const languageResponse: core.serialization.Schema<any, LanguageResponse> =
  core.serialization.object({
    languageId: core.serialization.property('language_id', core.serialization.string()),
    name: core.serialization.string(),
  });
export const languageResponseResponse = languageResponse;
export const languageResponseRequest = languageResponse;
