import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  startSpeakerSeparationResponseModelRequest,
  startSpeakerSeparationResponseModelResponse,
} from '../../api/types/StartSpeakerSeparationResponseModel';

export const StartSpeakerSeparationResponseModel: core.serialization.Schema<
  StartSpeakerSeparationResponseModel.Raw,
  ElevenLabs.StartSpeakerSeparationResponseModel
> = startSpeakerSeparationResponseModelResponse;

export declare namespace StartSpeakerSeparationResponseModel {
  export interface Raw {
    status: string;
  }
}
