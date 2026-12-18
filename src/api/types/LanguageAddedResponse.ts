import * as core from '../../core';

export interface LanguageAddedResponse {
  version: number;
}
/**
 * zurg schema for the LanguageAddedResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const languageAddedResponse: core.serialization.Schema<any, LanguageAddedResponse> =
  core.serialization.object({
    version: core.serialization.number(),
  });
export const languageAddedResponseResponse = languageAddedResponse;
export const languageAddedResponseRequest = languageAddedResponse;
