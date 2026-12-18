import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentSmbMetadataRequest,
  agentSmbMetadataResponse,
} from '../../api/types/AgentSmbMetadata';
import type { SmbAgentType } from './SmbAgentType';

export const AgentSmbMetadata: core.serialization.Schema<
  AgentSmbMetadata.Raw,
  ElevenLabs.AgentSmbMetadata
> = agentSmbMetadataResponse;

export declare namespace AgentSmbMetadata {
  export interface Raw {
    agent_type: SmbAgentType.Raw;
    is_ephemeral?: boolean | null;
    source_fingerprint?: string | null;
  }
}
