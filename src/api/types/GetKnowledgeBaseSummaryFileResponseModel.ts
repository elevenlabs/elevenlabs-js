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
  GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem,
  getKnowledgeBaseSummaryFileResponseModelDependentAgentsItem,
} from './GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem';
import {
  GetKnowledgeBaseSummaryFileResponseModelType,
  getKnowledgeBaseSummaryFileResponseModelType,
} from './GetKnowledgeBaseSummaryFileResponseModelType';
import { ExternalFileSyncInfo, externalFileSyncInfo } from './ExternalFileSyncInfo';
import { AutoSyncInfo, autoSyncInfo } from './AutoSyncInfo';
import { FileRefreshStatus, fileRefreshStatus } from './FileRefreshStatus';

export interface GetKnowledgeBaseSummaryFileResponseModel {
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
  dependentAgents: GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem[];
  type: 'file';
  externalSyncInfo?: ExternalFileSyncInfo;
  autoSyncInfo?: AutoSyncInfo;
  refreshStatus?: FileRefreshStatus;
  isFrozen?: boolean;
}
/**
 * zurg schema for the GetKnowledgeBaseSummaryFileResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getKnowledgeBaseSummaryFileResponseModel: core.serialization.Schema<
  any,
  GetKnowledgeBaseSummaryFileResponseModel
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
      core.serialization.lazy(() => getKnowledgeBaseSummaryFileResponseModelDependentAgentsItem),
    ),
  ),
  externalSyncInfo: core.serialization.property(
    'external_sync_info',
    core.serialization.lazy(() => externalFileSyncInfo).optional(),
  ),
  autoSyncInfo: core.serialization.property(
    'auto_sync_info',
    core.serialization.lazy(() => autoSyncInfo).optional(),
  ),
  refreshStatus: core.serialization.property(
    'refresh_status',
    core.serialization.lazy(() => fileRefreshStatus).optional(),
  ),
  isFrozen: core.serialization.property('is_frozen', core.serialization.boolean().optional()),
}) as unknown as core.serialization.Schema<any, GetKnowledgeBaseSummaryFileResponseModel>;
export const getKnowledgeBaseSummaryFileResponseModelResponse =
  getKnowledgeBaseSummaryFileResponseModel;
export const getKnowledgeBaseSummaryFileResponseModelRequest =
  getKnowledgeBaseSummaryFileResponseModel;
