import * as core from '../../core';

/**
 * Character-level timing data for the audio chunk, useful for synchronized text display or lip-syncing.
 */
export interface AudioResponseAudioEventAlignment {
  chars: string[];
  charStartTimesMs: number[];
  charDurationsMs: number[];
}
/**
 * zurg schema for the AudioResponseAudioEventAlignment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioResponseAudioEventAlignment: core.serialization.Schema<
  any,
  AudioResponseAudioEventAlignment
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
export const audioResponseAudioEventAlignmentResponse = audioResponseAudioEventAlignment;
export const audioResponseAudioEventAlignmentRequest = audioResponseAudioEventAlignment;
