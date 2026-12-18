import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPostRequest,
  bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPostResponse,
} from '../../../../../../api/resources/voices/resources/pvc/types/BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost';

export const BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost: core.serialization.Schema<
  BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost.Raw,
  ElevenLabs.voices.pvc.BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost
> = bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPostResponse;

export declare namespace BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost {
  export interface Raw {
    model_id?: string | null;
  }
}
