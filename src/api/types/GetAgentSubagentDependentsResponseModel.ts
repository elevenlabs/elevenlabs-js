import * as core from '../../core';
import {
  GetAgentSubagentDependentsResponseModelAgentsItem,
  getAgentSubagentDependentsResponseModelAgentsItem,
} from './GetAgentSubagentDependentsResponseModelAgentsItem';
import { DependentBranchInfo, dependentBranchInfo } from './DependentBranchInfo';

/**
 * Agents and branches that use an agent as a subagent.
 */
export interface GetAgentSubagentDependentsResponseModel {
  agents: GetAgentSubagentDependentsResponseModelAgentsItem[];
  branches?: DependentBranchInfo[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the GetAgentSubagentDependentsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAgentSubagentDependentsResponseModel: core.serialization.Schema<
  any,
  GetAgentSubagentDependentsResponseModel
> = core.serialization.object({
  agents: core.serialization.list(
    core.serialization.lazy(() => getAgentSubagentDependentsResponseModelAgentsItem),
  ),
  branches: core.serialization.list(core.serialization.lazy(() => dependentBranchInfo)).optional(),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getAgentSubagentDependentsResponseModelResponse =
  getAgentSubagentDependentsResponseModel;
export const getAgentSubagentDependentsResponseModelRequest =
  getAgentSubagentDependentsResponseModel;
