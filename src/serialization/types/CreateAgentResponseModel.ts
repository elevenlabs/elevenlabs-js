import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createAgentResponseModelRequest,
  createAgentResponseModelResponse,
} from '../../api/types/CreateAgentResponseModel';

export const CreateAgentResponseModel: core.serialization.Schema<
  CreateAgentResponseModel.Raw,
  ElevenLabs.CreateAgentResponseModel
> = createAgentResponseModelResponse;

export declare namespace CreateAgentResponseModel {
  export interface Raw {
    agent_id: string;
  }
}
