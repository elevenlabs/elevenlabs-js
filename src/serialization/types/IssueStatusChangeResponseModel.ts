import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  issueStatusChangeResponseModelRequest,
  issueStatusChangeResponseModelResponse,
} from '../../api/types/IssueStatusChangeResponseModel';
import type { AgentIssueStatus } from './AgentIssueStatus';

export const IssueStatusChangeResponseModel: core.serialization.Schema<
  IssueStatusChangeResponseModel.Raw,
  ElevenLabs.IssueStatusChangeResponseModel
> = issueStatusChangeResponseModelResponse;

export declare namespace IssueStatusChangeResponseModel {
  export interface Raw {
    status: AgentIssueStatus.Raw;
    changed_by_user_id: string | null;
    changed_at_unix_secs: number;
  }
}
