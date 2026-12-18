import * as core from '../../core';

export interface AudioOutputAlignment {
  chars: string[];
  charStartTimesMs: number[];
  charDurationsMs: number[];
}
/**
 * zurg schema for the AudioOutputAlignment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioOutputAlignment: core.serialization.Schema<any, AudioOutputAlignment> =
  core.serialization.object({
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
export const audioOutputAlignmentResponse = audioOutputAlignment;
export const audioOutputAlignmentRequest = audioOutputAlignment;
