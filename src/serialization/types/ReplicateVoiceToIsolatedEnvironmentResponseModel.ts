import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  replicateVoiceToIsolatedEnvironmentResponseModelRequest,
  replicateVoiceToIsolatedEnvironmentResponseModelResponse,
} from '../../api/types/ReplicateVoiceToIsolatedEnvironmentResponseModel';

export const ReplicateVoiceToIsolatedEnvironmentResponseModel: core.serialization.Schema<
  ReplicateVoiceToIsolatedEnvironmentResponseModel.Raw,
  ElevenLabs.ReplicateVoiceToIsolatedEnvironmentResponseModel
> = replicateVoiceToIsolatedEnvironmentResponseModelResponse;

export declare namespace ReplicateVoiceToIsolatedEnvironmentResponseModel {
  export interface Raw {
    voice_id: string;
  }
}
