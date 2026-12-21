import * as core from '../../core';

export interface AudioOutputNormalizedAlignment {
  chars: string[];
  charStartTimesMs: number[];
  charDurationsMs: number[];
}
/**
 * zurg schema for the AudioOutputNormalizedAlignment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioOutputNormalizedAlignment: core.serialization.Schema<
  any,
  AudioOutputNormalizedAlignment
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
export const audioOutputNormalizedAlignmentResponse = audioOutputNormalizedAlignment;
export const audioOutputNormalizedAlignmentRequest = audioOutputNormalizedAlignment;
