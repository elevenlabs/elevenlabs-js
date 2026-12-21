import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createAgentTestResponseModelRequest,
  createAgentTestResponseModelResponse,
} from '../../api/types/CreateAgentTestResponseModel';

export const CreateAgentTestResponseModel: core.serialization.Schema<
  CreateAgentTestResponseModel.Raw,
  ElevenLabs.CreateAgentTestResponseModel
> = createAgentTestResponseModelResponse;

export declare namespace CreateAgentTestResponseModel {
  export interface Raw {
    id: string;
  }
}
