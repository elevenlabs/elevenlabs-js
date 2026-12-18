import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyCreateDubbingProjectV1DubbingProjectPostRequest,
  bodyCreateDubbingProjectV1DubbingProjectPostResponse,
} from '../../../../../../api/resources/dubbing/resources/project/types/BodyCreateDubbingProjectV1DubbingProjectPost';
import type { CreateProjectRequestModelId } from './CreateProjectRequestModelId';

export const BodyCreateDubbingProjectV1DubbingProjectPost: core.serialization.Schema<
  BodyCreateDubbingProjectV1DubbingProjectPost.Raw,
  ElevenLabs.dubbing.project.BodyCreateDubbingProjectV1DubbingProjectPost
> = bodyCreateDubbingProjectV1DubbingProjectPostResponse;

export declare namespace BodyCreateDubbingProjectV1DubbingProjectPost {
  export interface Raw {
    file?: core.file.Uploadable | null;
    source_url?: string | null;
    reference?: string | null;
    source_language?: string | null;
    model_id?: CreateProjectRequestModelId.Raw | null;
    keyterms?: string[] | null;
    webhook_ids?: string[] | null;
    target_language?: string | null;
    priority?: number | null;
    transcript?: core.file.Uploadable | null;
  }
}
