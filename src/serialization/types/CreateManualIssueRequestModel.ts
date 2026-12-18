import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createManualIssueRequestModelRequest,
  createManualIssueRequestModelResponse,
} from '../../api/types/CreateManualIssueRequestModel';
import type { AgentIssuePriority } from './AgentIssuePriority';

export const CreateManualIssueRequestModel: core.serialization.Schema<
  CreateManualIssueRequestModel.Raw,
  ElevenLabs.CreateManualIssueRequestModel
> = createManualIssueRequestModelResponse;

export declare namespace CreateManualIssueRequestModel {
  export interface Raw {
    title?: string | null;
    qa_comment: string;
    priority?: AgentIssuePriority.Raw | null;
  }
}
