import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePostRequest,
  bodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePostResponse,
} from '../../api/types/BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost';

export const BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost: core.serialization.Schema<
  BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost.Raw,
  ElevenLabs.BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost
> = bodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePostResponse;

export declare namespace BodyAddALanguageToTheResourceV1DubbingResourceDubbingIdLanguagePost {
  export interface Raw {
    language: string | null;
  }
}
