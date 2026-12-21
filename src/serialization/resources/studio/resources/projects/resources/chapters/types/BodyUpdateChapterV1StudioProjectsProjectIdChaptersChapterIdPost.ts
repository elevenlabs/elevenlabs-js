import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostRequest,
  bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostResponse,
} from '../../../../../../../../api/resources/studio/resources/projects/resources/chapters/types/BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost';
import type { ChapterContentInputModel } from '../../../../../../../types/ChapterContentInputModel';

export const BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost: core.serialization.Schema<
  BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost.Raw,
  ElevenLabs.studio.projects.chapters.BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost
> = bodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPostResponse;

export declare namespace BodyUpdateChapterV1StudioProjectsProjectIdChaptersChapterIdPost {
  export interface Raw {
    name?: string | null;
    content?: ChapterContentInputModel.Raw | null;
  }
}
