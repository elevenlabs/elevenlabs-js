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
  GetKnowledgeBaseUrlResponseModelType,
  getKnowledgeBaseUrlResponseModelType,
} from './GetKnowledgeBaseUrlResponseModelType';
import { ContentFormat, contentFormat } from './ContentFormat';
import { AutoSyncInfo, autoSyncInfo } from './AutoSyncInfo';

export interface GetKnowledgeBaseUrlResponseModel {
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
  type: 'url';
  url: string;
  extractedInnerHtml: string;
  /** Canonical representation of a knowledge base document's stored content.

HTML is the legacy default; documents created before this field existed are
interpreted as HTML. */
  contentFormat?: ContentFormat;
  autoSyncInfo?: AutoSyncInfo;
}
/**
 * zurg schema for the GetKnowledgeBaseUrlResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getKnowledgeBaseUrlResponseModel: core.serialization.Schema<
  any,
  GetKnowledgeBaseUrlResponseModel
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
  url: core.serialization.string(),
  extractedInnerHtml: core.serialization.property(
    'extracted_inner_html',
    core.serialization.string(),
  ),
  contentFormat: core.serialization.property(
    'content_format',
    core.serialization.lazy(() => contentFormat).optional(),
  ),
  autoSyncInfo: core.serialization.property(
    'auto_sync_info',
    core.serialization.lazy(() => autoSyncInfo).optional(),
  ),
}) as unknown as core.serialization.Schema<any, GetKnowledgeBaseUrlResponseModel>;
export const getKnowledgeBaseUrlResponseModelResponse = getKnowledgeBaseUrlResponseModel;
export const getKnowledgeBaseUrlResponseModelRequest = getKnowledgeBaseUrlResponseModel;
