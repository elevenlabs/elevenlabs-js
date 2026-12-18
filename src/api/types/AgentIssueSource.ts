import * as core from '../../core';

export const AgentIssueSource = {
  Qa: 'qa',
  Agent: 'agent',
  Manual: 'manual',
} as const;

export type AgentIssueSource = (typeof AgentIssueSource)[keyof typeof AgentIssueSource];

export const agentIssueSource: core.serialization.Schema<any, AgentIssueSource> =
  core.serialization.enum_(['qa', 'agent', 'manual']);
