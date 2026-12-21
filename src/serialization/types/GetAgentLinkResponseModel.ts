import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAgentLinkResponseModelRequest,
  getAgentLinkResponseModelResponse,
} from '../../api/types/GetAgentLinkResponseModel';
import type { ConversationTokenResponseModel } from './ConversationTokenResponseModel';

export const GetAgentLinkResponseModel: core.serialization.Schema<
  GetAgentLinkResponseModel.Raw,
  ElevenLabs.GetAgentLinkResponseModel
> = getAgentLinkResponseModelResponse;

export declare namespace GetAgentLinkResponseModel {
  export interface Raw {
    agent_id: string;
    token?: ConversationTokenResponseModel.Raw | null;
  }
}
