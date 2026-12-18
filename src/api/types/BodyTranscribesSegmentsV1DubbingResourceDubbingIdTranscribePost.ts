import * as core from '../../core';

export interface BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost {
  /** Transcribe this specific list of segments. */
  segments: string[];
}
/**
 * zurg schema for the BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost: core.serialization.Schema<
  any,
  BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost
> = core.serialization.object({
  segments: core.serialization.list(core.serialization.string()),
});
export const bodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePostResponse =
  bodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost;
export const bodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePostRequest =
  bodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost;
