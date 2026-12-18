import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyCreateLipsyncJobV1LipsyncPostRequest,
  bodyCreateLipsyncJobV1LipsyncPostResponse,
} from '../../../../api/resources/lipsync/types/BodyCreateLipsyncJobV1LipsyncPost';
import type { CreateLipsyncRequestModelId } from './CreateLipsyncRequestModelId';

export const BodyCreateLipsyncJobV1LipsyncPost: core.serialization.Schema<
  BodyCreateLipsyncJobV1LipsyncPost.Raw,
  ElevenLabs.lipsync.BodyCreateLipsyncJobV1LipsyncPost
> = bodyCreateLipsyncJobV1LipsyncPostResponse;

export declare namespace BodyCreateLipsyncJobV1LipsyncPost {
  export interface Raw {
    video_file?: core.file.Uploadable | null;
    video_url?: string | null;
    audio_file?: core.file.Uploadable | null;
    audio_url?: string | null;
    model_id?: CreateLipsyncRequestModelId.Raw | null;
    reference?: string | null;
  }
}
