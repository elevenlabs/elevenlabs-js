import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseSummaryFileResponseModelRequest,
  getKnowledgeBaseSummaryFileResponseModelResponse,
} from '../../api/types/GetKnowledgeBaseSummaryFileResponseModel';
import type { AutoSyncInfo } from './AutoSyncInfo';
import type { ChunkingOverride } from './ChunkingOverride';
import type { DocumentUsageModeEnum } from './DocumentUsageModeEnum';
import type { ExternalFileSyncInfo } from './ExternalFileSyncInfo';
import type { FileRefreshStatus } from './FileRefreshStatus';
import type { GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem } from './GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem';
import type { GetKnowledgeBaseSummaryFileResponseModelType } from './GetKnowledgeBaseSummaryFileResponseModelType';
import type { KnowledgeBaseDocumentMetadataResponseModel } from './KnowledgeBaseDocumentMetadataResponseModel';
import type { KnowledgeBaseFolderPathSegmentSummaryResponseModel } from './KnowledgeBaseFolderPathSegmentSummaryResponseModel';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const GetKnowledgeBaseSummaryFileResponseModel: core.serialization.Schema<
  GetKnowledgeBaseSummaryFileResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryFileResponseModel
> = getKnowledgeBaseSummaryFileResponseModelResponse as unknown as core.serialization.Schema<
  GetKnowledgeBaseSummaryFileResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryFileResponseModel
>;

export declare namespace GetKnowledgeBaseSummaryFileResponseModel {
  export interface Raw {
    id: string;
    name: string;
    metadata: KnowledgeBaseDocumentMetadataResponseModel.Raw;
    supported_usages: DocumentUsageModeEnum.Raw[];
    access_info: ResourceAccessInfo.Raw;
    folder_parent_id?: string | null;
    chunking_override?: ChunkingOverride.Raw | null;
    folder_path?: KnowledgeBaseFolderPathSegmentSummaryResponseModel.Raw[] | null;
    dependent_agents: GetKnowledgeBaseSummaryFileResponseModelDependentAgentsItem.Raw[];
    type: GetKnowledgeBaseSummaryFileResponseModelType.Raw;
    external_sync_info?: ExternalFileSyncInfo.Raw | null;
    auto_sync_info?: AutoSyncInfo.Raw | null;
    refresh_status?: FileRefreshStatus.Raw | null;
    is_frozen?: boolean | null;
  }
}
