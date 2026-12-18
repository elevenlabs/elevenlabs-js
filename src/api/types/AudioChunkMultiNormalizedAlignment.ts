import * as core from '../../core';

export interface AudioChunkMultiNormalizedAlignment {
  chars: string[];
  charStartTimesMs: number[];
  charDurationsMs: number[];
}
/**
 * zurg schema for the AudioChunkMultiNormalizedAlignment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioChunkMultiNormalizedAlignment: core.serialization.Schema<
  any,
  AudioChunkMultiNormalizedAlignment
> = core.serialization.object({
  chars: core.serialization.list(core.serialization.string()),
  charStartTimesMs: core.serialization.property(
    'char_start_times_ms',
    core.serialization.list(core.serialization.number()),
  ),
  charDurationsMs: core.serialization.property(
    'char_durations_ms',
    core.serialization.list(core.serialization.number()),
  ),
});
export const audioChunkMultiNormalizedAlignmentResponse = audioChunkMultiNormalizedAlignment;
export const audioChunkMultiNormalizedAlignmentRequest = audioChunkMultiNormalizedAlignment;
