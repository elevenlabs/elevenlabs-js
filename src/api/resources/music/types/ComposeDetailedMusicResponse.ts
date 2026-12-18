import * as core from '../../../../core';

/**
 * Raw multipart/mixed response data that clients must parse. Contains two parts separated by boundary: 1) application/json part with composition_plan and song_metadata 2) audio/* part with binary audio data and Content-Disposition header
 */
export interface ComposeDetailedMusicResponse {
  compositionPlan?: Record<string, unknown>;
  songMetadata?: Record<string, unknown>;
  audio?: string;
}
/**
 * zurg schema for the ComposeDetailedMusicResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const composeDetailedMusicResponse: core.serialization.Schema<
  any,
  ComposeDetailedMusicResponse
> = core.serialization.object({
  compositionPlan: core.serialization.property(
    'composition_plan',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  songMetadata: core.serialization.property(
    'song_metadata',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  audio: core.serialization.string().optional(),
});
export const composeDetailedMusicResponseResponse = composeDetailedMusicResponse;
export const composeDetailedMusicResponseRequest = composeDetailedMusicResponse;
