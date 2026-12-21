import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentSortBy } from '../../api/types/AgentSortBy';

export const AgentSortBy: core.serialization.Schema<AgentSortBy.Raw, ElevenLabs.AgentSortBy> =
  agentSortBy;

export declare namespace AgentSortBy {
  export type Raw = 'name' | 'created_at' | 'updated_at' | 'call_count_7d';
}
