import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyUpdateStudioProjectV1StudioProjectsProjectIdPostRequest,
  bodyUpdateStudioProjectV1StudioProjectsProjectIdPostResponse,
} from '../../../../../../api/resources/studio/resources/projects/types/BodyUpdateStudioProjectV1StudioProjectsProjectIdPost';

export const BodyUpdateStudioProjectV1StudioProjectsProjectIdPost: core.serialization.Schema<
  BodyUpdateStudioProjectV1StudioProjectsProjectIdPost.Raw,
  ElevenLabs.studio.projects.BodyUpdateStudioProjectV1StudioProjectsProjectIdPost
> = bodyUpdateStudioProjectV1StudioProjectsProjectIdPostResponse;

export declare namespace BodyUpdateStudioProjectV1StudioProjectsProjectIdPost {
  export interface Raw {
    name: string;
    default_title_voice_id: string;
    default_paragraph_voice_id: string;
    title?: string | null;
    author?: string | null;
    isbn_number?: string | null;
    volume_normalization?: boolean | null;
  }
}
