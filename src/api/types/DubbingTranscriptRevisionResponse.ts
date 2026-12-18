import * as core from '../../core';

/**
 * The new revision after a source edit that returns no segment, such as a delete.
 */
export interface DubbingTranscriptRevisionResponse {
  /** The project's source-transcript revision after this edit. */
  revision: number;
}
/**
 * zurg schema for the DubbingTranscriptRevisionResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTranscriptRevisionResponse: core.serialization.Schema<
  any,
  DubbingTranscriptRevisionResponse
> = core.serialization.object({
  revision: core.serialization.number(),
});
export const dubbingTranscriptRevisionResponseResponse = dubbingTranscriptRevisionResponse;
export const dubbingTranscriptRevisionResponseRequest = dubbingTranscriptRevisionResponse;
