import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostRequest,
  bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostResponse,
} from '../../../../../../../../api/resources/studio/resources/projects/resources/content/types/BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost';

export const BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost: core.serialization.Schema<
  BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost.Raw,
  ElevenLabs.studio.projects.content.BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost
> = bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostResponse;

export declare namespace BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost {
  export interface Raw {
    from_url?: string | null;
    from_document?: core.file.Uploadable | null;
    from_content_json?: string | null;
    auto_convert?: boolean | null;
  }
}
