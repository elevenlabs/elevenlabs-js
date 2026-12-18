import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPostRequest,
  bodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPostResponse,
} from '../../api/types/BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost';

export const BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost: core.serialization.Schema<
  BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost.Raw,
  ElevenLabs.BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost
> = bodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPostResponse;

export declare namespace BodyCreateANewSpeakerV1DubbingResourceDubbingIdSpeakerPost {
  export interface Raw {
    speaker_name?: string | null;
    voice_id?: string | null;
    voice_stability?: number | null;
    voice_similarity?: number | null;
    voice_style?: number | null;
  }
}
