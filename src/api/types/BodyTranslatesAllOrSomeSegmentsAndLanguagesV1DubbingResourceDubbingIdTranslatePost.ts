import * as core from '../../core';

export interface BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost {
  /** Translate only this list of segments. */
  segments: string[];
  /** Translate only these languages for each segment. */
  languages?: string[];
}
/**
 * zurg schema for the BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost: core.serialization.Schema<
  any,
  BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost
> = core.serialization.object({
  segments: core.serialization.list(core.serialization.string()),
  languages: core.serialization.list(core.serialization.string()).optional(),
});
export const translatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePostResponse =
  bodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost;
export const translatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePostRequest =
  bodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost;
