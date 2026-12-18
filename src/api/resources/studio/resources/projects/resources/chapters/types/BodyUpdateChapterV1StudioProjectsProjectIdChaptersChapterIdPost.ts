import * as core from '../../../../../../../../core';
import {
  ChapterContentInputModel,
  chapterContentInputModel,
} from '../../../../../../../types/ChapterContentInputModel';

export interface BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost {
  /** The name of the chapter, used for identification only. */
  name?: string;
  /** The chapter content to use. */
  content?: ChapterContentInputModel;
}
/**
 * zurg schema for the BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost: core.serialization.Schema<
  any,
  BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost
> = core.serialization.object({
  name: core.serialization.string().optional(),
  content: core.serialization.lazy(() => chapterContentInputModel).optional(),
});
export const bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostResponse =
  bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost;
export const bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostRequest =
  bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost;
