import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentSummaryResponseModelRequest,
  agentSummaryResponseModelResponse,
} from '../../api/types/AgentSummaryResponseModel';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const AgentSummaryResponseModel: core.serialization.Schema<
  AgentSummaryResponseModel.Raw,
  ElevenLabs.AgentSummaryResponseModel
> = agentSummaryResponseModelResponse;

export declare namespace AgentSummaryResponseModel {
  export interface Raw {
    agent_id: string;
    name: string;
    voice_id: string;
    tags: string[];
    created_at_unix_secs: number;
    updated_at_unix_secs: number;
    access_info: ResourceAccessInfo.Raw;
    last_call_time_unix_secs?: number | null;
    archived?: boolean | null;
  }
}
