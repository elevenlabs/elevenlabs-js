import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createAgentIssueRequestModelRequest,
  createAgentIssueRequestModelResponse,
} from '../../api/types/CreateAgentIssueRequestModel';
import type { AgentIssuePriority } from './AgentIssuePriority';
import type { TurnCommentRequestModel } from './TurnCommentRequestModel';

export const CreateAgentIssueRequestModel: core.serialization.Schema<
  CreateAgentIssueRequestModel.Raw,
  ElevenLabs.CreateAgentIssueRequestModel
> = createAgentIssueRequestModelResponse;

export declare namespace CreateAgentIssueRequestModel {
  export interface Raw {
    conversation_id: string;
    title?: string | null;
    qa_comment?: string | null;
    turn_comments?: TurnCommentRequestModel.Raw[] | null;
    priority?: AgentIssuePriority.Raw | null;
  }
}
