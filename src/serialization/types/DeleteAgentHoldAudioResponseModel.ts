import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteAgentHoldAudioResponseModelRequest,
  deleteAgentHoldAudioResponseModelResponse,
} from '../../api/types/DeleteAgentHoldAudioResponseModel';

export const DeleteAgentHoldAudioResponseModel: core.serialization.Schema<
  DeleteAgentHoldAudioResponseModel.Raw,
  ElevenLabs.DeleteAgentHoldAudioResponseModel
> = deleteAgentHoldAudioResponseModelResponse;

export declare namespace DeleteAgentHoldAudioResponseModel {
  export interface Raw {
    agent_id: string;
  }
}
