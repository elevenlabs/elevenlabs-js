import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAgentTopicsResponseModelRequest,
  getAgentTopicsResponseModelResponse,
} from '../../api/types/GetAgentTopicsResponseModel';
import type { AgentTopicResponseModel } from './AgentTopicResponseModel';

export const GetAgentTopicsResponseModel: core.serialization.Schema<
  GetAgentTopicsResponseModel.Raw,
  ElevenLabs.GetAgentTopicsResponseModel
> = getAgentTopicsResponseModelResponse;

export declare namespace GetAgentTopicsResponseModel {
  export interface Raw {
    topics: AgentTopicResponseModel.Raw[];
    window_start_unix_secs: number;
    window_end_unix_secs: number;
    aggregated_run_count?: number | null;
    has_more?: boolean | null;
    next_cursor?: string | null;
  }
}
