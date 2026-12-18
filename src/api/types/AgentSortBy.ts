import * as core from '../../core';

export const AgentSortBy = {
  Name: 'name',
  CreatedAt: 'created_at',
  UpdatedAt: 'updated_at',
  CallCount7D: 'call_count_7d',
} as const;

export type AgentSortBy = (typeof AgentSortBy)[keyof typeof AgentSortBy];

export const agentSortBy: core.serialization.Schema<any, AgentSortBy> = core.serialization.enum_([
  'name',
  'created_at',
  'updated_at',
  'call_count_7d',
]);
