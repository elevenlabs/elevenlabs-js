import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listResponseAgentBranchSummaryRequest,
  listResponseAgentBranchSummaryResponse,
} from '../../api/types/ListResponseAgentBranchSummary';
import type { AgentBranchSummary } from './AgentBranchSummary';
import type { ListResponseMeta } from './ListResponseMeta';

export const ListResponseAgentBranchSummary: core.serialization.Schema<
  ListResponseAgentBranchSummary.Raw,
  ElevenLabs.ListResponseAgentBranchSummary
> = listResponseAgentBranchSummaryResponse;

export declare namespace ListResponseAgentBranchSummary {
  export interface Raw {
    meta?: ListResponseMeta.Raw | null;
    results: AgentBranchSummary.Raw[];
  }
}
