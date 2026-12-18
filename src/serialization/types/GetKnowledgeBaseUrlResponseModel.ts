import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseUrlResponseModelRequest,
  getKnowledgeBaseUrlResponseModelResponse,
} from '../../api/types/GetKnowledgeBaseUrlResponseModel';
import type { AutoSyncInfo } from './AutoSyncInfo';
import type { ChunkingOverride } from './ChunkingOverride';
import type { ContentFormat } from './ContentFormat';
import type { DocumentUsageModeEnum } from './DocumentUsageModeEnum';
import type { GetKnowledgeBaseUrlResponseModelType } from './GetKnowledgeBaseUrlResponseModelType';
import type { KnowledgeBaseDocumentMetadataResponseModel } from './KnowledgeBaseDocumentMetadataResponseModel';
import type { KnowledgeBaseFolderPathSegmentResponseModel } from './KnowledgeBaseFolderPathSegmentResponseModel';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const GetKnowledgeBaseUrlResponseModel: core.serialization.Schema<
  GetKnowledgeBaseUrlResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseUrlResponseModel
> = getKnowledgeBaseUrlResponseModelResponse as unknown as core.serialization.Schema<
  GetKnowledgeBaseUrlResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseUrlResponseModel
>;

export declare namespace GetKnowledgeBaseUrlResponseModel {
  export interface Raw {
    id: string;
    name: string;
    metadata: KnowledgeBaseDocumentMetadataResponseModel.Raw;
    supported_usages: DocumentUsageModeEnum.Raw[];
    access_info: ResourceAccessInfo.Raw;
    folder_parent_id?: string | null;
    chunking_override?: ChunkingOverride.Raw | null;
    folder_path?: KnowledgeBaseFolderPathSegmentResponseModel.Raw[] | null;
    type: GetKnowledgeBaseUrlResponseModelType.Raw;
    url: string;
    extracted_inner_html: string;
    content_format?: ContentFormat.Raw | null;
    auto_sync_info?: AutoSyncInfo.Raw | null;
  }
}
