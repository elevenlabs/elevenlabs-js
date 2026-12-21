import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAgentIssuesPageResponseModelRequest,
  getAgentIssuesPageResponseModelResponse,
} from '../../api/types/GetAgentIssuesPageResponseModel';
import type { AgentIssueResponseModel } from './AgentIssueResponseModel';

export const GetAgentIssuesPageResponseModel: core.serialization.Schema<
  GetAgentIssuesPageResponseModel.Raw,
  ElevenLabs.GetAgentIssuesPageResponseModel
> = getAgentIssuesPageResponseModelResponse;

export declare namespace GetAgentIssuesPageResponseModel {
  export interface Raw {
    issues: AgentIssueResponseModel.Raw[];
    agent_conversation_tickets: AgentIssueResponseModel.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}
