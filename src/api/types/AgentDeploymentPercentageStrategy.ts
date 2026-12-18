import * as core from '../../core';
import {
  AgentDeploymentPercentageStrategyType,
  agentDeploymentPercentageStrategyType,
} from './AgentDeploymentPercentageStrategyType';

export interface AgentDeploymentPercentageStrategy {
  type?: AgentDeploymentPercentageStrategyType;
  /** Traffic percentage to deploy */
  trafficPercentage: number;
}
/**
 * zurg schema for the AgentDeploymentPercentageStrategy model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentDeploymentPercentageStrategy: core.serialization.Schema<
  any,
  AgentDeploymentPercentageStrategy
> = core.serialization.object({
  type: core.serialization.lazy(() => agentDeploymentPercentageStrategyType).optional(),
  trafficPercentage: core.serialization.property('traffic_percentage', core.serialization.number()),
});
export const agentDeploymentPercentageStrategyResponse = agentDeploymentPercentageStrategy;
export const agentDeploymentPercentageStrategyRequest = agentDeploymentPercentageStrategy;
