import * as core from '../../core';
import {
  KnowledgeBaseDocumentMetadataResponseModel,
  knowledgeBaseDocumentMetadataResponseModel,
} from './KnowledgeBaseDocumentMetadataResponseModel';
import { DocumentUsageModeEnum, documentUsageModeEnum } from './DocumentUsageModeEnum';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';
import { ChunkingOverride, chunkingOverride } from './ChunkingOverride';
import {
  KnowledgeBaseFolderPathSegmentResponseModel,
  knowledgeBaseFolderPathSegmentResponseModel,
} from './KnowledgeBaseFolderPathSegmentResponseModel';
import {
  GetKnowledgeBaseFileResponseModelType,
  getKnowledgeBaseFileResponseModelType,
} from './GetKnowledgeBaseFileResponseModelType';
import { ContentFormat, contentFormat } from './ContentFormat';
import { ExternalFileSyncInfo, externalFileSyncInfo } from './ExternalFileSyncInfo';
import { AutoSyncInfo, autoSyncInfo } from './AutoSyncInfo';
import { FileRefreshStatus, fileRefreshStatus } from './FileRefreshStatus';

export interface GetKnowledgeBaseFileResponseModel {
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
  folderPath?: KnowledgeBaseFolderPathSegmentResponseModel[];
  type: 'file';
  extractedInnerHtml: string;
  /** Canonical representation of a knowledge base document's stored content.

HTML is the legacy default; documents created before this field existed are
interpreted as HTML. */
  contentFormat?: ContentFormat;
  filename: string;
  externalSyncInfo?: ExternalFileSyncInfo;
  autoSyncInfo?: AutoSyncInfo;
  /** In-flight or last refresh state for an externally-synced file. Used by clients to render sync progress and disable re-sync while a refresh is queued or processing. */
  refreshStatus?: FileRefreshStatus;
  isFrozen?: boolean;
}
/**
 * zurg schema for the GetKnowledgeBaseFileResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getKnowledgeBaseFileResponseModel: core.serialization.Schema<
  any,
  GetKnowledgeBaseFileResponseModel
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
      .list(core.serialization.lazy(() => knowledgeBaseFolderPathSegmentResponseModel))
      .optional(),
  ),
  extractedInnerHtml: core.serialization.property(
    'extracted_inner_html',
    core.serialization.string(),
  ),
  contentFormat: core.serialization.property(
    'content_format',
    core.serialization.lazy(() => contentFormat).optional(),
  ),
  filename: core.serialization.string(),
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
}) as unknown as core.serialization.Schema<any, GetKnowledgeBaseFileResponseModel>;
export const getKnowledgeBaseFileResponseModelResponse = getKnowledgeBaseFileResponseModel;
export const getKnowledgeBaseFileResponseModelRequest = getKnowledgeBaseFileResponseModel;
