import * as core from '../../core';
import {
  GetAnalysisItemDependentAgentsResponseModelAgentsItem,
  getAnalysisItemDependentAgentsResponseModelAgentsItem,
} from './GetAnalysisItemDependentAgentsResponseModelAgentsItem';
import { DependentBranchInfo, dependentBranchInfo } from './DependentBranchInfo';

export interface GetAnalysisItemDependentAgentsResponseModel {
  agents: GetAnalysisItemDependentAgentsResponseModelAgentsItem[];
  branches?: DependentBranchInfo[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the GetAnalysisItemDependentAgentsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAnalysisItemDependentAgentsResponseModel: core.serialization.Schema<
  any,
  GetAnalysisItemDependentAgentsResponseModel
> = core.serialization.object({
  agents: core.serialization.list(
    core.serialization.lazy(() => getAnalysisItemDependentAgentsResponseModelAgentsItem),
  ),
  branches: core.serialization.list(core.serialization.lazy(() => dependentBranchInfo)).optional(),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getAnalysisItemDependentAgentsResponseModelResponse =
  getAnalysisItemDependentAgentsResponseModel;
export const getAnalysisItemDependentAgentsResponseModelRequest =
  getAnalysisItemDependentAgentsResponseModel;
