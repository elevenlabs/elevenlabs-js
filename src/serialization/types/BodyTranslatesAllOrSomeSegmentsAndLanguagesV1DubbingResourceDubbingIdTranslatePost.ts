import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePostRequest,
  translatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePostResponse,
} from '../../api/types/BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost';

export const BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost: core.serialization.Schema<
  BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost.Raw,
  ElevenLabs.BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost
> = translatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePostResponse;

export declare namespace BodyTranslatesAllOrSomeSegmentsAndLanguagesV1DubbingResourceDubbingIdTranslatePost {
  export interface Raw {
    segments: string[];
    languages: string[] | null;
  }
}
