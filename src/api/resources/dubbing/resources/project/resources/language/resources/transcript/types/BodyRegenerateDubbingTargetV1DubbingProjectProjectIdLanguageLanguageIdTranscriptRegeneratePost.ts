import * as core from '../../../../../../../../../../core';

export interface BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost {
  /** Segments to re-dub even though they have not been edited, for a fresh take. Billed like edited segments. Edited segments are re-dubbed either way. */
  segmentIds?: string[];
}
/**
 * zurg schema for the BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost: core.serialization.Schema<
  any,
  BodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost
> = core.serialization.object({
  segmentIds: core.serialization.property(
    'segment_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const targetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePostResponse =
  bodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost;
export const dubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePostRequest =
  bodyRegenerateDubbingTargetV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegeneratePost;
