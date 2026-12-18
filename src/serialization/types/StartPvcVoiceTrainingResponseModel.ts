import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  startPvcVoiceTrainingResponseModelRequest,
  startPvcVoiceTrainingResponseModelResponse,
} from '../../api/types/StartPvcVoiceTrainingResponseModel';

export const StartPvcVoiceTrainingResponseModel: core.serialization.Schema<
  StartPvcVoiceTrainingResponseModel.Raw,
  ElevenLabs.StartPvcVoiceTrainingResponseModel
> = startPvcVoiceTrainingResponseModelResponse;

export declare namespace StartPvcVoiceTrainingResponseModel {
  export interface Raw {
    status: string;
  }
}
