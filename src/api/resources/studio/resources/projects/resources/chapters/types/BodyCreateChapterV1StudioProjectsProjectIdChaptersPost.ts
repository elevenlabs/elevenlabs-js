import * as core from '../../../../../../../../core';

export interface BodyCreateChapterV1StudioProjectsProjectIdChaptersPost {
  /** The name of the chapter, used for identification only. */
  name: string;
  /** An optional URL from which we will extract content to initialize the Studio project. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank. */
  fromUrl?: string;
}
/**
 * zurg schema for the BodyCreateChapterV1StudioProjectsProjectIdChaptersPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateChapterV1StudioProjectsProjectIdChaptersPost: core.serialization.Schema<
  any,
  BodyCreateChapterV1StudioProjectsProjectIdChaptersPost
> = core.serialization.object({
  name: core.serialization.string(),
  fromUrl: core.serialization.property('from_url', core.serialization.string().optional()),
});
export const bodyCreateChapterV1StudioProjectsProjectIdChaptersPostResponse =
  bodyCreateChapterV1StudioProjectsProjectIdChaptersPost;
export const bodyCreateChapterV1StudioProjectsProjectIdChaptersPostRequest =
  bodyCreateChapterV1StudioProjectsProjectIdChaptersPost;
