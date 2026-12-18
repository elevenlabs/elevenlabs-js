import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyCreateChapterV1StudioProjectsProjectIdChaptersPostRequest,
  bodyCreateChapterV1StudioProjectsProjectIdChaptersPostResponse,
} from '../../../../../../../../api/resources/studio/resources/projects/resources/chapters/types/BodyCreateChapterV1StudioProjectsProjectIdChaptersPost';

export const BodyCreateChapterV1StudioProjectsProjectIdChaptersPost: core.serialization.Schema<
  BodyCreateChapterV1StudioProjectsProjectIdChaptersPost.Raw,
  ElevenLabs.studio.projects.chapters.BodyCreateChapterV1StudioProjectsProjectIdChaptersPost
> = bodyCreateChapterV1StudioProjectsProjectIdChaptersPostResponse;

export declare namespace BodyCreateChapterV1StudioProjectsProjectIdChaptersPost {
  export interface Raw {
    name: string;
    from_url?: string | null;
  }
}
