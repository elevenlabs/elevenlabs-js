import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAgentsPageResponseModelRequest,
  getAgentsPageResponseModelResponse,
} from '../../api/types/GetAgentsPageResponseModel';
import type { AgentSummaryResponseModel } from './AgentSummaryResponseModel';

export const GetAgentsPageResponseModel: core.serialization.Schema<
  GetAgentsPageResponseModel.Raw,
  ElevenLabs.GetAgentsPageResponseModel
> = getAgentsPageResponseModelResponse;

export declare namespace GetAgentsPageResponseModel {
  export interface Raw {
    agents: AgentSummaryResponseModel.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}
