import * as core from '../../core';

export interface BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost {
  /** Dub only this list of segments. */
  segments: string[];
  /** Dub only these languages for each segment. */
  languages?: string[];
}
/**
 * zurg schema for the BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost: core.serialization.Schema<
  any,
  BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost
> = core.serialization.object({
  segments: core.serialization.list(core.serialization.string()),
  languages: core.serialization.list(core.serialization.string()).optional(),
});
export const bodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPostResponse =
  bodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost;
export const bodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPostRequest =
  bodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost;
