import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPostRequest,
  bodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPostResponse,
} from '../../api/types/BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPost';

export const BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPost: core.serialization.Schema<
  BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPost.Raw,
  ElevenLabs.BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPost
> = bodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPostResponse;

export declare namespace BodyMoveSegmentsBetweenSpeakersV1DubbingResourceDubbingIdMigrateSegmentsPost {
  export interface Raw {
    segment_ids: string[];
    speaker_id: string;
  }
}
