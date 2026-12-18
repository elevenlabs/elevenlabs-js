import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseFileResponseModelRequest,
  getKnowledgeBaseFileResponseModelResponse,
} from '../../api/types/GetKnowledgeBaseFileResponseModel';
import type { AutoSyncInfo } from './AutoSyncInfo';
import type { ChunkingOverride } from './ChunkingOverride';
import type { ContentFormat } from './ContentFormat';
import type { DocumentUsageModeEnum } from './DocumentUsageModeEnum';
import type { ExternalFileSyncInfo } from './ExternalFileSyncInfo';
import type { FileRefreshStatus } from './FileRefreshStatus';
import type { GetKnowledgeBaseFileResponseModelType } from './GetKnowledgeBaseFileResponseModelType';
import type { KnowledgeBaseDocumentMetadataResponseModel } from './KnowledgeBaseDocumentMetadataResponseModel';
import type { KnowledgeBaseFolderPathSegmentResponseModel } from './KnowledgeBaseFolderPathSegmentResponseModel';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const GetKnowledgeBaseFileResponseModel: core.serialization.Schema<
  GetKnowledgeBaseFileResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseFileResponseModel
> = getKnowledgeBaseFileResponseModelResponse as unknown as core.serialization.Schema<
  GetKnowledgeBaseFileResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseFileResponseModel
>;

export declare namespace GetKnowledgeBaseFileResponseModel {
  export interface Raw {
    id: string;
    name: string;
    metadata: KnowledgeBaseDocumentMetadataResponseModel.Raw;
    supported_usages: DocumentUsageModeEnum.Raw[];
    access_info: ResourceAccessInfo.Raw;
    folder_parent_id?: string | null;
    chunking_override?: ChunkingOverride.Raw | null;
    folder_path?: KnowledgeBaseFolderPathSegmentResponseModel.Raw[] | null;
    type: GetKnowledgeBaseFileResponseModelType.Raw;
    extracted_inner_html: string;
    content_format?: ContentFormat.Raw | null;
    filename: string;
    external_sync_info?: ExternalFileSyncInfo.Raw | null;
    auto_sync_info?: AutoSyncInfo.Raw | null;
    refresh_status?: FileRefreshStatus.Raw | null;
    is_frozen?: boolean | null;
  }
}
