import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentVersionParentsRequest,
  agentVersionParentsResponse,
} from '../../api/types/AgentVersionParents';

export const AgentVersionParents: core.serialization.Schema<
  AgentVersionParents.Raw,
  ElevenLabs.AgentVersionParents
> = agentVersionParentsResponse;

export declare namespace AgentVersionParents {
  export interface Raw {
    in_branch_parent_id?: string | null;
    out_of_branch_parent_id?: string | null;
    merged_into_branch_id?: string | null;
    merged_from_branch_id?: string | null;
    merged_from_version_id?: string | null;
    rebased_from_version_id?: string | null;
  }
}
