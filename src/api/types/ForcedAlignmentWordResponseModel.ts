import * as core from '../../core';

/**
 * Model representing a single word with its timing information from the aligner.
 */
export interface ForcedAlignmentWordResponseModel {
  /** The word that was transcribed. */
  text: string;
  /** The start time of the word in seconds. */
  start: number;
  /** The end time of the word in seconds. */
  end: number;
  /** The average alignment loss/confidence score for this word, calculated from its constituent characters. */
  loss: number;
}
/**
 * zurg schema for the ForcedAlignmentWordResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const forcedAlignmentWordResponseModel: core.serialization.Schema<
  any,
  ForcedAlignmentWordResponseModel
> = core.serialization.object({
  text: core.serialization.string(),
  start: core.serialization.number(),
  end: core.serialization.number(),
  loss: core.serialization.number(),
});
export const forcedAlignmentWordResponseModelResponse = forcedAlignmentWordResponseModel;
export const forcedAlignmentWordResponseModelRequest = forcedAlignmentWordResponseModel;
