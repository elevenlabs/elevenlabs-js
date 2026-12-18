import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePostRequest,
  bodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePostResponse,
} from '../../api/types/BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost';

export const BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost: core.serialization.Schema<
  BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost.Raw,
  ElevenLabs.BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost
> = bodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePostResponse;

export declare namespace BodyTranscribesSegmentsV1DubbingResourceDubbingIdTranscribePost {
  export interface Raw {
    segments: string[];
  }
}
