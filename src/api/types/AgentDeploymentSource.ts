import * as core from '../../core';

export const AgentDeploymentSource = {
  Manual: 'manual',
  BranchMerge: 'branch_merge',
  Duplicate: 'duplicate',
} as const;

export type AgentDeploymentSource =
  (typeof AgentDeploymentSource)[keyof typeof AgentDeploymentSource];

export const agentDeploymentSource: core.serialization.Schema<any, AgentDeploymentSource> =
  core.serialization.enum_(['manual', 'branch_merge', 'duplicate']);
