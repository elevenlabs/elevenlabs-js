import * as core from '../../core';

/**
 * The accepted re-dub: what it covers and what it cost.
 */
export interface DubbingRegenerateResponse {
  /** The segments this re-dub re-synthesizes: those with edits to apply and those named in `segment_ids`. */
  regeneratedSegmentIds: string[];
  /** Seconds of audio this re-dub covers — the edited regions only, never the whole target. `charged_seconds` is the part of it that was billed. */
  regeneratedSeconds: number;
  /** Seconds actually billed, after the free-regeneration allowance. Zero when the re-dub cost nothing — either the allowance covered all of it, or the project's included generation did. */
  chargedSeconds: number;
  /** Free-regeneration seconds left for this language target after this re-dub. The allowance is the source's own duration. */
  freeRegenerationSecondsRemaining: number;
}
/**
 * zurg schema for the DubbingRegenerateResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingRegenerateResponse: core.serialization.Schema<any, DubbingRegenerateResponse> =
  core.serialization.object({
    regeneratedSegmentIds: core.serialization.property(
      'regenerated_segment_ids',
      core.serialization.list(core.serialization.string()),
    ),
    regeneratedSeconds: core.serialization.property(
      'regenerated_seconds',
      core.serialization.number(),
    ),
    chargedSeconds: core.serialization.property('charged_seconds', core.serialization.number()),
    freeRegenerationSecondsRemaining: core.serialization.property(
      'free_regeneration_seconds_remaining',
      core.serialization.number(),
    ),
  });
export const dubbingRegenerateResponseResponse = dubbingRegenerateResponse;
export const dubbingRegenerateResponseRequest = dubbingRegenerateResponse;
