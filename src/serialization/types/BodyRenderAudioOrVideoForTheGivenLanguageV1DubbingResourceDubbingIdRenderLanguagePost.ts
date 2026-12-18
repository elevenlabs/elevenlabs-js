import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostRequest,
  audioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostResponse,
} from '../../api/types/BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost';
import type { RenderType } from './RenderType';

export const BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost: core.serialization.Schema<
  BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost.Raw,
  ElevenLabs.BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost
> = audioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePostResponse;

export declare namespace BodyRenderAudioOrVideoForTheGivenLanguageV1DubbingResourceDubbingIdRenderLanguagePost {
  export interface Raw {
    render_type: RenderType.Raw;
    normalize_volume?: boolean | null;
  }
}
