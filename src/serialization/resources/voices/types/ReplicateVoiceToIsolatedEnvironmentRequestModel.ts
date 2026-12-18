import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  replicateVoiceToIsolatedEnvironmentRequestModelRequest,
  replicateVoiceToIsolatedEnvironmentRequestModelResponse,
} from '../../../../api/resources/voices/types/ReplicateVoiceToIsolatedEnvironmentRequestModel';

export const ReplicateVoiceToIsolatedEnvironmentRequestModel: core.serialization.Schema<
  ReplicateVoiceToIsolatedEnvironmentRequestModel.Raw,
  ElevenLabs.voices.ReplicateVoiceToIsolatedEnvironmentRequestModel
> = replicateVoiceToIsolatedEnvironmentRequestModelResponse;

export declare namespace ReplicateVoiceToIsolatedEnvironmentRequestModel {
  export interface Raw {
    target_workspace_id: string;
    preserve_voice_id?: boolean | null;
  }
}
