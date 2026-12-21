import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mergeAgentIssuesRequestModelRequest,
  mergeAgentIssuesRequestModelResponse,
} from '../../api/types/MergeAgentIssuesRequestModel';

export const MergeAgentIssuesRequestModel: core.serialization.Schema<
  MergeAgentIssuesRequestModel.Raw,
  ElevenLabs.MergeAgentIssuesRequestModel
> = mergeAgentIssuesRequestModelResponse;

export declare namespace MergeAgentIssuesRequestModel {
  export interface Raw {
    source_issue_ids: string[];
    source_ticket_ids?: string[] | null;
  }
}
