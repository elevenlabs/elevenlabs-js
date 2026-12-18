import * as core from '../../core';
import {
  GetToolDependentAgentsResponseModelAgentsItem,
  getToolDependentAgentsResponseModelAgentsItem,
} from './GetToolDependentAgentsResponseModelAgentsItem';
import { DependentBranchInfo, dependentBranchInfo } from './DependentBranchInfo';

export interface GetToolDependentAgentsResponseModel {
  agents: GetToolDependentAgentsResponseModelAgentsItem[];
  branches?: DependentBranchInfo[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the GetToolDependentAgentsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getToolDependentAgentsResponseModel: core.serialization.Schema<
  any,
  GetToolDependentAgentsResponseModel
> = core.serialization.object({
  agents: core.serialization.list(
    core.serialization.lazy(() => getToolDependentAgentsResponseModelAgentsItem),
  ),
  branches: core.serialization.list(core.serialization.lazy(() => dependentBranchInfo)).optional(),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getToolDependentAgentsResponseModelResponse = getToolDependentAgentsResponseModel;
export const getToolDependentAgentsResponseModelRequest = getToolDependentAgentsResponseModel;
