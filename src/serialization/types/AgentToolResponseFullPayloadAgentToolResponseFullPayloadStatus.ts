import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentToolResponseFullPayloadAgentToolResponseFullPayloadStatus } from '../../api/types/AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus';

export const AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus: core.serialization.Schema<
  AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus.Raw,
  ElevenLabs.AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus
> = agentToolResponseFullPayloadAgentToolResponseFullPayloadStatus;

export declare namespace AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus {
  export type Raw = 'success' | 'error' | 'blocked' | 'skipped';
}
