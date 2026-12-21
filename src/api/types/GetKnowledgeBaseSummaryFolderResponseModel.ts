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
  GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem,
  getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem,
} from './GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem';
import {
  GetKnowledgeBaseSummaryFolderResponseModelType,
  getKnowledgeBaseSummaryFolderResponseModelType,
} from './GetKnowledgeBaseSummaryFolderResponseModelType';
import { AutoSyncInfo, autoSyncInfo } from './AutoSyncInfo';
import { ExternalFolderSyncInfo, externalFolderSyncInfo } from './ExternalFolderSyncInfo';

export interface GetKnowledgeBaseSummaryFolderResponseModel {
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
  dependentAgents: GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem[];
  type: 'folder';
  childrenCount: number;
  /** Number of non-folder documents anywhere in this folder's subtree (recursive). Counting stops past 1000; */
  documentCount: number;
  autoSyncInfo?: AutoSyncInfo;
  externalSyncInfo?: ExternalFolderSyncInfo;
  isFrozen?: boolean;
}
/**
 * zurg schema for the GetKnowledgeBaseSummaryFolderResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getKnowledgeBaseSummaryFolderResponseModel: core.serialization.Schema<
  any,
  GetKnowledgeBaseSummaryFolderResponseModel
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
      core.serialization.lazy(() => getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem),
    ),
  ),
  childrenCount: core.serialization.property('children_count', core.serialization.number()),
  documentCount: core.serialization.property('document_count', core.serialization.number()),
  autoSyncInfo: core.serialization.property(
    'auto_sync_info',
    core.serialization.lazy(() => autoSyncInfo).optional(),
  ),
  externalSyncInfo: core.serialization.property(
    'external_sync_info',
    core.serialization.lazy(() => externalFolderSyncInfo).optional(),
  ),
  isFrozen: core.serialization.property('is_frozen', core.serialization.boolean().optional()),
}) as unknown as core.serialization.Schema<any, GetKnowledgeBaseSummaryFolderResponseModel>;
export const getKnowledgeBaseSummaryFolderResponseModelResponse =
  getKnowledgeBaseSummaryFolderResponseModel;
export const getKnowledgeBaseSummaryFolderResponseModelRequest =
  getKnowledgeBaseSummaryFolderResponseModel;
