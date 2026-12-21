import * as core from '../../core';

export interface CharacterAlignmentResponseModel {
  characters: string[];
  characterStartTimesSeconds: number[];
  characterEndTimesSeconds: number[];
}
/**
 * zurg schema for the CharacterAlignmentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const characterAlignmentResponseModel: core.serialization.Schema<
  any,
  CharacterAlignmentResponseModel
> = core.serialization.object({
  characters: core.serialization.list(core.serialization.string()),
  characterStartTimesSeconds: core.serialization.property(
    'character_start_times_seconds',
    core.serialization.list(core.serialization.number()),
  ),
  characterEndTimesSeconds: core.serialization.property(
    'character_end_times_seconds',
    core.serialization.list(core.serialization.number()),
  ),
});
export const characterAlignmentResponseModelResponse = characterAlignmentResponseModel;
export const characterAlignmentResponseModelRequest = characterAlignmentResponseModel;
