import * as core from '../../core';

export interface BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost {
  /** The Target language. */
  language?: string;
}
/**
 * zurg schema for the BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost: core.serialization.Schema<
  any,
  BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost
> = core.serialization.object({
  language: core.serialization.string().optional(),
});
export const bodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePostResponse =
  bodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost;
export const bodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePostRequest =
  bodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost;
