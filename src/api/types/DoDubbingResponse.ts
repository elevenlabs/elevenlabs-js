import * as core from '../../core';

export interface DoDubbingResponse {
  /** The ID of the dubbing project. */
  dubbingId: string;
  /** The expected duration of the dubbing project in seconds. */
  expectedDurationSec: number;
}
/**
 * zurg schema for the DoDubbingResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const doDubbingResponse: core.serialization.Schema<any, DoDubbingResponse> =
  core.serialization.object({
    dubbingId: core.serialization.property('dubbing_id', core.serialization.string()),
    expectedDurationSec: core.serialization.property(
      'expected_duration_sec',
      core.serialization.number(),
    ),
  });
export const doDubbingResponseResponse = doDubbingResponse;
export const doDubbingResponseRequest = doDubbingResponse;
