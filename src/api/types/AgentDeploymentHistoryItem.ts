import * as core from '../../core';
import { AgentDeploymentSource, agentDeploymentSource } from './AgentDeploymentSource';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';

export interface AgentDeploymentHistoryItem {
  /** ID of the deployment */
  id: string;
  /** Map of branch IDs to traffic percentages */
  trafficPercentageBranchIdMap?: Record<string, number>;
  /** Unix timestamp of when the traffic split was applied */
  deployedAtUnixSecs: number;
  /** Whether this is the live traffic split */
  isActive: boolean;
  /** What caused this traffic split change. Null for deployments created before this was recorded. */
  source?: AgentDeploymentSource;
  /** Access information for the deployment, including who created it */
  accessInfo?: ResourceAccessInfo;
}
/**
 * zurg schema for the AgentDeploymentHistoryItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentDeploymentHistoryItem: core.serialization.Schema<
  any,
  AgentDeploymentHistoryItem
> = core.serialization.object({
  id: core.serialization.string(),
  trafficPercentageBranchIdMap: core.serialization.property(
    'traffic_percentage_branch_id_map',
    core.serialization.record(core.serialization.string(), core.serialization.number()).optional(),
  ),
  deployedAtUnixSecs: core.serialization.property(
    'deployed_at_unix_secs',
    core.serialization.number(),
  ),
  isActive: core.serialization.property('is_active', core.serialization.boolean()),
  source: core.serialization.lazy(() => agentDeploymentSource).optional(),
  accessInfo: core.serialization.property(
    'access_info',
    core.serialization.lazy(() => resourceAccessInfo).optional(),
  ),
});
export const agentDeploymentHistoryItemResponse = agentDeploymentHistoryItem;
export const agentDeploymentHistoryItemRequest = agentDeploymentHistoryItem;
