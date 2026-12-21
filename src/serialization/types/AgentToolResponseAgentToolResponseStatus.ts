import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentToolResponseAgentToolResponseStatus } from '../../api/types/AgentToolResponseAgentToolResponseStatus';

export const AgentToolResponseAgentToolResponseStatus: core.serialization.Schema<
  AgentToolResponseAgentToolResponseStatus.Raw,
  ElevenLabs.AgentToolResponseAgentToolResponseStatus
> = agentToolResponseAgentToolResponseStatus;

export declare namespace AgentToolResponseAgentToolResponseStatus {
  export type Raw = 'success' | 'error' | 'blocked' | 'skipped';
}
