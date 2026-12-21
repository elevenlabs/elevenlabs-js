import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentToolResponseStatus } from '../../api/types/AgentToolResponseStatus';

export const AgentToolResponseStatus: core.serialization.Schema<
  AgentToolResponseStatus.Raw,
  ElevenLabs.AgentToolResponseStatus
> = agentToolResponseStatus;

export declare namespace AgentToolResponseStatus {
  export type Raw = 'success' | 'error' | 'blocked' | 'skipped';
}
