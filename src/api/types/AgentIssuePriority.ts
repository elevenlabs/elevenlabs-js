import * as core from '../../core';

export const AgentIssuePriority = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
  Urgent: 'urgent',
} as const;

export type AgentIssuePriority = (typeof AgentIssuePriority)[keyof typeof AgentIssuePriority];

export const agentIssuePriority: core.serialization.Schema<any, AgentIssuePriority> =
  core.serialization.enum_(['low', 'medium', 'high', 'urgent']);
