import * as core from '../../core';
import {
  AgentDeploymentPercentageStrategy,
  agentDeploymentPercentageStrategy,
} from './AgentDeploymentPercentageStrategy';

export interface AgentDeploymentRequestItem {
  /** ID of the branch to deploy */
  branchId: string;
  deploymentStrategy: AgentDeploymentPercentageStrategy;
}
/**
 * zurg schema for the AgentDeploymentRequestItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentDeploymentRequestItem: core.serialization.Schema<
  any,
  AgentDeploymentRequestItem
> = core.serialization.object({
  branchId: core.serialization.property('branch_id', core.serialization.string()),
  deploymentStrategy: core.serialization.property(
    'deployment_strategy',
    core.serialization.lazy(() => agentDeploymentPercentageStrategy),
  ),
});
export const agentDeploymentRequestItemResponse = agentDeploymentRequestItem;
export const agentDeploymentRequestItemRequest = agentDeploymentRequestItem;
