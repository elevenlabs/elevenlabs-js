import * as core from '../../core';

export interface AudioChunkMultiAlignment {
  chars: string[];
  charStartTimesMs: number[];
  charDurationsMs: number[];
}
/**
 * zurg schema for the AudioChunkMultiAlignment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioChunkMultiAlignment: core.serialization.Schema<any, AudioChunkMultiAlignment> =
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
export const audioChunkMultiAlignmentResponse = audioChunkMultiAlignment;
export const audioChunkMultiAlignmentRequest = audioChunkMultiAlignment;
