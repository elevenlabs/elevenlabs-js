import * as core from '../../core';

export interface SpeakerCreatedResponse {
  version: number;
  speakerId: string;
}
/**
 * zurg schema for the SpeakerCreatedResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speakerCreatedResponse: core.serialization.Schema<any, SpeakerCreatedResponse> =
  core.serialization.object({
    version: core.serialization.number(),
    speakerId: core.serialization.property('speaker_id', core.serialization.string()),
  });
export const speakerCreatedResponseResponse = speakerCreatedResponse;
export const speakerCreatedResponseRequest = speakerCreatedResponse;
