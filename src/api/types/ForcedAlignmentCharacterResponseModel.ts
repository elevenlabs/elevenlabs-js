import * as core from '../../core';

/**
 * Model representing a single character with its timing information from the aligner.
 */
export interface ForcedAlignmentCharacterResponseModel {
  /** The character that was transcribed. */
  text: string;
  /** The start time of the character in seconds. */
  start: number;
  /** The end time of the character in seconds. */
  end: number;
}
/**
 * zurg schema for the ForcedAlignmentCharacterResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const forcedAlignmentCharacterResponseModel: core.serialization.Schema<
  any,
  ForcedAlignmentCharacterResponseModel
> = core.serialization.object({
  text: core.serialization.string(),
  start: core.serialization.number(),
  end: core.serialization.number(),
});
export const forcedAlignmentCharacterResponseModelResponse = forcedAlignmentCharacterResponseModel;
export const forcedAlignmentCharacterResponseModelRequest = forcedAlignmentCharacterResponseModel;
