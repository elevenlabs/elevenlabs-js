import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentOutputStatus } from '../../api/types/AgentOutputStatus';

export const AgentOutputStatus: core.serialization.Schema<
  AgentOutputStatus.Raw,
  ElevenLabs.AgentOutputStatus
> = agentOutputStatus;

export declare namespace AgentOutputStatus {
  export type Raw =
    | 'in_progress'
    | 'completed'
    | 'requires_action'
    | 'failed'
    | 'timed_out'
    | 'interrupted';
}
