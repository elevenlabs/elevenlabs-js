import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseFolderResponseModelRequest,
  getKnowledgeBaseFolderResponseModelResponse,
} from '../../api/types/GetKnowledgeBaseFolderResponseModel';
import type { AutoSyncInfo } from './AutoSyncInfo';
import type { ChunkingOverride } from './ChunkingOverride';
import type { DocumentUsageModeEnum } from './DocumentUsageModeEnum';
import type { ExternalFolderSyncInfo } from './ExternalFolderSyncInfo';
import type { GetKnowledgeBaseFolderResponseModelType } from './GetKnowledgeBaseFolderResponseModelType';
import type { KbExternalSyncJob } from './KbExternalSyncJob';
import type { KnowledgeBaseDocumentMetadataResponseModel } from './KnowledgeBaseDocumentMetadataResponseModel';
import type { KnowledgeBaseFolderPathSegmentResponseModel } from './KnowledgeBaseFolderPathSegmentResponseModel';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const GetKnowledgeBaseFolderResponseModel: core.serialization.Schema<
  GetKnowledgeBaseFolderResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseFolderResponseModel
> = getKnowledgeBaseFolderResponseModelResponse as unknown as core.serialization.Schema<
  GetKnowledgeBaseFolderResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseFolderResponseModel
>;

export declare namespace GetKnowledgeBaseFolderResponseModel {
  export interface Raw {
    id: string;
    name: string;
    metadata: KnowledgeBaseDocumentMetadataResponseModel.Raw;
    supported_usages: DocumentUsageModeEnum.Raw[];
    access_info: ResourceAccessInfo.Raw;
    folder_parent_id?: string | null;
    chunking_override?: ChunkingOverride.Raw | null;
    folder_path?: KnowledgeBaseFolderPathSegmentResponseModel.Raw[] | null;
    type: GetKnowledgeBaseFolderResponseModelType.Raw;
    children_count: number;
    document_count: number;
    auto_sync_info?: AutoSyncInfo.Raw | null;
    external_sync_info?: ExternalFolderSyncInfo.Raw | null;
    is_frozen?: boolean | null;
    active_sync_job?: KbExternalSyncJob.Raw | null;
  }
}
