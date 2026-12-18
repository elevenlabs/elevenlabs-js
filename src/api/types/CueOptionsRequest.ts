import * as core from '../../core';

export interface CueOptionsRequest {
  /** Minimum duration of each cue in milliseconds. */
  minDurationMs?: number;
  /** Maximum duration of each cue in milliseconds. */
  maxDurationMs?: number;
  /** Maximum number of lines per cue. */
  maxLinesPerCue?: number;
  /** Maximum number of characters per line in a cue. */
  maxCharsPerLine?: number;
  /** Maximum characters per second reading speed. If not set, no reading speed limit is applied. */
  maxCharsPerS?: number;
  /** Minimum gap between consecutive cues in frames. If not set, no minimum gap is enforced. */
  minGapBetweenCuesFrames?: number;
}
/**
 * zurg schema for the CueOptionsRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const cueOptionsRequest: core.serialization.Schema<any, CueOptionsRequest> =
  core.serialization.object({
    minDurationMs: core.serialization.property(
      'min_duration_ms',
      core.serialization.number().optional(),
    ),
    maxDurationMs: core.serialization.property(
      'max_duration_ms',
      core.serialization.number().optional(),
    ),
    maxLinesPerCue: core.serialization.property(
      'max_lines_per_cue',
      core.serialization.number().optional(),
    ),
    maxCharsPerLine: core.serialization.property(
      'max_chars_per_line',
      core.serialization.number().optional(),
    ),
    maxCharsPerS: core.serialization.property(
      'max_chars_per_s',
      core.serialization.number().optional(),
    ),
    minGapBetweenCuesFrames: core.serialization.property(
      'min_gap_between_cues_frames',
      core.serialization.number().optional(),
    ),
  });
export const cueOptionsRequestResponse = cueOptionsRequest;
export const cueOptionsRequestRequest = cueOptionsRequest;
