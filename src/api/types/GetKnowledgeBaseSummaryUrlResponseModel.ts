import * as core from '../../core';
import {
  KnowledgeBaseDocumentMetadataResponseModel,
  knowledgeBaseDocumentMetadataResponseModel,
} from './KnowledgeBaseDocumentMetadataResponseModel';
import { DocumentUsageModeEnum, documentUsageModeEnum } from './DocumentUsageModeEnum';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';
import { ChunkingOverride, chunkingOverride } from './ChunkingOverride';
import {
  KnowledgeBaseFolderPathSegmentSummaryResponseModel,
  knowledgeBaseFolderPathSegmentSummaryResponseModel,
} from './KnowledgeBaseFolderPathSegmentSummaryResponseModel';
import {
  GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem,
  getKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem,
} from './GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem';
import {
  GetKnowledgeBaseSummaryUrlResponseModelType,
  getKnowledgeBaseSummaryUrlResponseModelType,
} from './GetKnowledgeBaseSummaryUrlResponseModelType';
import { AutoSyncInfo, autoSyncInfo } from './AutoSyncInfo';

export interface GetKnowledgeBaseSummaryUrlResponseModel {
  id: string;
  name: string;
  metadata: KnowledgeBaseDocumentMetadataResponseModel;
  supportedUsages: DocumentUsageModeEnum[];
  accessInfo: ResourceAccessInfo;
  /** The ID of the parent folder, or null if the document is at the root level. */
  folderParentId?: string;
  /** Per-entity RAG chunking override. Null means inherit from ancestors or the embedding model default. */
  chunkingOverride?: ChunkingOverride;
  /** The folder path segments leading to this entity, from root to parent folder. */
  folderPath?: KnowledgeBaseFolderPathSegmentSummaryResponseModel[];
  /** This field is deprecated, always empty, and will be removed in the future. Use the separate endpoint to get dependent agents instead. */
  dependentAgents: GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem[];
  type: 'url';
  url: string;
  autoSyncInfo?: AutoSyncInfo;
}
/**
 * zurg schema for the GetKnowledgeBaseSummaryUrlResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getKnowledgeBaseSummaryUrlResponseModel: core.serialization.Schema<
  any,
  GetKnowledgeBaseSummaryUrlResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string(),
  metadata: core.serialization.lazy(() => knowledgeBaseDocumentMetadataResponseModel),
  supportedUsages: core.serialization.property(
    'supported_usages',
    core.serialization.list(core.serialization.lazy(() => documentUsageModeEnum)),
  ),
  accessInfo: core.serialization.property(
    'access_info',
    core.serialization.lazy(() => resourceAccessInfo),
  ),
  folderParentId: core.serialization.property(
    'folder_parent_id',
    core.serialization.string().optional(),
  ),
  chunkingOverride: core.serialization.property(
    'chunking_override',
    core.serialization.lazy(() => chunkingOverride).optional(),
  ),
  folderPath: core.serialization.property(
    'folder_path',
    core.serialization
      .list(core.serialization.lazy(() => knowledgeBaseFolderPathSegmentSummaryResponseModel))
      .optional(),
  ),
  dependentAgents: core.serialization.property(
    'dependent_agents',
    core.serialization.list(
      core.serialization.lazy(() => getKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem),
    ),
  ),
  url: core.serialization.string(),
  autoSyncInfo: core.serialization.property(
    'auto_sync_info',
    core.serialization.lazy(() => autoSyncInfo).optional(),
  ),
}) as unknown as core.serialization.Schema<any, GetKnowledgeBaseSummaryUrlResponseModel>;
export const getKnowledgeBaseSummaryUrlResponseModelResponse =
  getKnowledgeBaseSummaryUrlResponseModel;
export const getKnowledgeBaseSummaryUrlResponseModelRequest =
  getKnowledgeBaseSummaryUrlResponseModel;
