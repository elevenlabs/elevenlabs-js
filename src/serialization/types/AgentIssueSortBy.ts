import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentIssueSortBy } from '../../api/types/AgentIssueSortBy';

export const AgentIssueSortBy: core.serialization.Schema<
  AgentIssueSortBy.Raw,
  ElevenLabs.AgentIssueSortBy
> = agentIssueSortBy;

export declare namespace AgentIssueSortBy {
  export type Raw = 'created_at' | 'priority' | 'last_reported';
}
