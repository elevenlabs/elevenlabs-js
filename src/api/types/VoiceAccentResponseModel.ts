import * as core from '../../core';

export interface VoiceAccentResponseModel {
  /** The accent value used for filtering shared voices via the `accent` query parameter on `GET /v1/shared-voices`. */
  accent: string;
  /** The language code this accent belongs to, e.g. `en`. */
  language: string;
  /** The full accent code, e.g. `en-american`. */
  code: string;
  /** The human-readable accent name, e.g. `American`. */
  name: string;
}
/**
 * zurg schema for the VoiceAccentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceAccentResponseModel: core.serialization.Schema<any, VoiceAccentResponseModel> =
  core.serialization.object({
    accent: core.serialization.string(),
    language: core.serialization.string(),
    code: core.serialization.string(),
    name: core.serialization.string(),
  });
export const voiceAccentResponseModelResponse = voiceAccentResponseModel;
export const voiceAccentResponseModelRequest = voiceAccentResponseModel;
