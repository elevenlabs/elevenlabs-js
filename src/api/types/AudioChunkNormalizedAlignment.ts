import * as core from '../../core';

export interface AudioChunkNormalizedAlignment {
  chars: string[];
  charStartTimesMs: number[];
  charDurationsMs: number[];
}
/**
 * zurg schema for the AudioChunkNormalizedAlignment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioChunkNormalizedAlignment: core.serialization.Schema<
  any,
  AudioChunkNormalizedAlignment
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
export const audioChunkNormalizedAlignmentResponse = audioChunkNormalizedAlignment;
export const audioChunkNormalizedAlignmentRequest = audioChunkNormalizedAlignment;
