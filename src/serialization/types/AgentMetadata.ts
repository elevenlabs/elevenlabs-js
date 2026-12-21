import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentMetadataRequest, agentMetadataResponse } from '../../api/types/AgentMetadata';

export const AgentMetadata: core.serialization.Schema<AgentMetadata.Raw, ElevenLabs.AgentMetadata> =
  agentMetadataResponse;

export declare namespace AgentMetadata {
  export interface Raw {
    agent_id: string;
    branch_id?: string | null;
    workflow_node_id?: string | null;
    version_id?: string | null;
  }
}
