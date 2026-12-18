import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAgentEmbedResponseModelRequest,
  getAgentEmbedResponseModelResponse,
} from '../../api/types/GetAgentEmbedResponseModel';
import type { WidgetConfigResponse } from './WidgetConfigResponse';

export const GetAgentEmbedResponseModel: core.serialization.Schema<
  GetAgentEmbedResponseModel.Raw,
  ElevenLabs.GetAgentEmbedResponseModel
> = getAgentEmbedResponseModelResponse;

export declare namespace GetAgentEmbedResponseModel {
  export interface Raw {
    agent_id: string;
    widget_config: WidgetConfigResponse.Raw;
  }
}
