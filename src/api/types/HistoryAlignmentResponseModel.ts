import * as core from '../../core';

export interface HistoryAlignmentResponseModel {
  /** The characters in the alignment. */
  characters: string[];
  /** The start times of the characters in seconds. */
  characterStartTimesSeconds: number[];
  /** The end times of the characters in seconds. */
  characterEndTimesSeconds: number[];
}
/**
 * zurg schema for the HistoryAlignmentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const historyAlignmentResponseModel: core.serialization.Schema<
  any,
  HistoryAlignmentResponseModel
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
export const historyAlignmentResponseModelResponse = historyAlignmentResponseModel;
export const historyAlignmentResponseModelRequest = historyAlignmentResponseModel;
