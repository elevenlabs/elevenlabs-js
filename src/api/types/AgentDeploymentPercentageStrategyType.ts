import * as core from '../../core';

export const AgentDeploymentPercentageStrategyType = {
  Percentage: 'percentage',
} as const;

export type AgentDeploymentPercentageStrategyType =
  (typeof AgentDeploymentPercentageStrategyType)[keyof typeof AgentDeploymentPercentageStrategyType];

export const agentDeploymentPercentageStrategyType: core.serialization.Schema<
  any,
  AgentDeploymentPercentageStrategyType
> = core.serialization.stringLiteral('percentage');
