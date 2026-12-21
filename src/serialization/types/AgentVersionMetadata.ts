import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentVersionMetadataRequest,
  agentVersionMetadataResponse,
} from '../../api/types/AgentVersionMetadata';
import type { AgentVersionParents } from './AgentVersionParents';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const AgentVersionMetadata: core.serialization.Schema<
  AgentVersionMetadata.Raw,
  ElevenLabs.AgentVersionMetadata
> = agentVersionMetadataResponse;

export declare namespace AgentVersionMetadata {
  export interface Raw {
    id: string;
    agent_id: string;
    branch_id: string;
    version_description: string;
    seq_no_in_branch: number;
    time_committed_secs: number;
    parents: AgentVersionParents.Raw;
    access_info?: ResourceAccessInfo.Raw | null;
    merged_authors?: ResourceAccessInfo.Raw[] | null;
  }
}
