import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentIssuePriority } from '../../api/types/AgentIssuePriority';

export const AgentIssuePriority: core.serialization.Schema<
  AgentIssuePriority.Raw,
  ElevenLabs.AgentIssuePriority
> = agentIssuePriority;

export declare namespace AgentIssuePriority {
  export type Raw = 'low' | 'medium' | 'high' | 'urgent';
}
