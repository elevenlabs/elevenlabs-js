import * as core from '../../core';

export interface SpeakerUpdatedResponse {
  version: number;
}
/**
 * zurg schema for the SpeakerUpdatedResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speakerUpdatedResponse: core.serialization.Schema<any, SpeakerUpdatedResponse> =
  core.serialization.object({
    version: core.serialization.number(),
  });
export const speakerUpdatedResponseResponse = speakerUpdatedResponse;
export const speakerUpdatedResponseRequest = speakerUpdatedResponse;
