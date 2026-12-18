import * as core from '../../core';

export interface CharacterAlignmentModel {
  characters: string[];
  characterStartTimesSeconds: number[];
  characterEndTimesSeconds: number[];
}
/**
 * zurg schema for the CharacterAlignmentModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const characterAlignmentModel: core.serialization.Schema<any, CharacterAlignmentModel> =
  core.serialization.object({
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
export const characterAlignmentModelResponse = characterAlignmentModel;
export const characterAlignmentModelRequest = characterAlignmentModel;
