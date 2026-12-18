import * as core from '../../core';
import {
  GetKnowledgeBaseDependentAgentsResponseModelAgentsItem,
  getKnowledgeBaseDependentAgentsResponseModelAgentsItem,
} from './GetKnowledgeBaseDependentAgentsResponseModelAgentsItem';
import { DependentBranchInfo, dependentBranchInfo } from './DependentBranchInfo';

export interface GetKnowledgeBaseDependentAgentsResponseModel {
  agents: GetKnowledgeBaseDependentAgentsResponseModelAgentsItem[];
  branches?: DependentBranchInfo[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the GetKnowledgeBaseDependentAgentsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getKnowledgeBaseDependentAgentsResponseModel: core.serialization.Schema<
  any,
  GetKnowledgeBaseDependentAgentsResponseModel
> = core.serialization.object({
  agents: core.serialization.list(
    core.serialization.lazy(() => getKnowledgeBaseDependentAgentsResponseModelAgentsItem),
  ),
  branches: core.serialization.list(core.serialization.lazy(() => dependentBranchInfo)).optional(),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getKnowledgeBaseDependentAgentsResponseModelResponse =
  getKnowledgeBaseDependentAgentsResponseModel;
export const getKnowledgeBaseDependentAgentsResponseModelRequest =
  getKnowledgeBaseDependentAgentsResponseModel;
