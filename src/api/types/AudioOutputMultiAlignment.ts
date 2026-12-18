import * as core from '../../core';

export interface AudioOutputMultiAlignment {
  chars: string[];
  charStartTimesMs: number[];
  charDurationsMs: number[];
}
/**
 * zurg schema for the AudioOutputMultiAlignment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioOutputMultiAlignment: core.serialization.Schema<any, AudioOutputMultiAlignment> =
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
export const audioOutputMultiAlignmentResponse = audioOutputMultiAlignment;
export const audioOutputMultiAlignmentRequest = audioOutputMultiAlignment;
