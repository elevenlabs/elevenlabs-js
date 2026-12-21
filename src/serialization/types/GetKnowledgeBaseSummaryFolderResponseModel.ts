import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseSummaryFolderResponseModelRequest,
  getKnowledgeBaseSummaryFolderResponseModelResponse,
} from '../../api/types/GetKnowledgeBaseSummaryFolderResponseModel';
import type { AutoSyncInfo } from './AutoSyncInfo';
import type { ChunkingOverride } from './ChunkingOverride';
import type { DocumentUsageModeEnum } from './DocumentUsageModeEnum';
import type { ExternalFolderSyncInfo } from './ExternalFolderSyncInfo';
import type { GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem } from './GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem';
import type { GetKnowledgeBaseSummaryFolderResponseModelType } from './GetKnowledgeBaseSummaryFolderResponseModelType';
import type { KnowledgeBaseDocumentMetadataResponseModel } from './KnowledgeBaseDocumentMetadataResponseModel';
import type { KnowledgeBaseFolderPathSegmentSummaryResponseModel } from './KnowledgeBaseFolderPathSegmentSummaryResponseModel';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const GetKnowledgeBaseSummaryFolderResponseModel: core.serialization.Schema<
  GetKnowledgeBaseSummaryFolderResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryFolderResponseModel
> = getKnowledgeBaseSummaryFolderResponseModelResponse as unknown as core.serialization.Schema<
  GetKnowledgeBaseSummaryFolderResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryFolderResponseModel
>;

export declare namespace GetKnowledgeBaseSummaryFolderResponseModel {
  export interface Raw {
    id: string;
    name: string;
    metadata: KnowledgeBaseDocumentMetadataResponseModel.Raw;
    supported_usages: DocumentUsageModeEnum.Raw[];
    access_info: ResourceAccessInfo.Raw;
    folder_parent_id?: string | null;
    chunking_override?: ChunkingOverride.Raw | null;
    folder_path?: KnowledgeBaseFolderPathSegmentSummaryResponseModel.Raw[] | null;
    dependent_agents: GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem.Raw[];
    type: GetKnowledgeBaseSummaryFolderResponseModelType.Raw;
    children_count: number;
    document_count: number;
    auto_sync_info?: AutoSyncInfo.Raw | null;
    external_sync_info?: ExternalFolderSyncInfo.Raw | null;
    is_frozen?: boolean | null;
  }
}
