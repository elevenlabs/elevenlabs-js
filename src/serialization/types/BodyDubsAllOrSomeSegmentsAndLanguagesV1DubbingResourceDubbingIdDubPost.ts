import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPostRequest,
  bodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPostResponse,
} from '../../api/types/BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost';

export const BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost: core.serialization.Schema<
  BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost.Raw,
  ElevenLabs.BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost
> = bodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPostResponse;

export declare namespace BodyDubsAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdDubPost {
  export interface Raw {
    segments: string[];
    languages: string[] | null;
  }
}
