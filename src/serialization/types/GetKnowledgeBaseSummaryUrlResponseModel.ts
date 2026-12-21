import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseSummaryUrlResponseModelRequest,
  getKnowledgeBaseSummaryUrlResponseModelResponse,
} from '../../api/types/GetKnowledgeBaseSummaryUrlResponseModel';
import type { AutoSyncInfo } from './AutoSyncInfo';
import type { ChunkingOverride } from './ChunkingOverride';
import type { DocumentUsageModeEnum } from './DocumentUsageModeEnum';
import type { GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem } from './GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem';
import type { GetKnowledgeBaseSummaryUrlResponseModelType } from './GetKnowledgeBaseSummaryUrlResponseModelType';
import type { KnowledgeBaseDocumentMetadataResponseModel } from './KnowledgeBaseDocumentMetadataResponseModel';
import type { KnowledgeBaseFolderPathSegmentSummaryResponseModel } from './KnowledgeBaseFolderPathSegmentSummaryResponseModel';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const GetKnowledgeBaseSummaryUrlResponseModel: core.serialization.Schema<
  GetKnowledgeBaseSummaryUrlResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryUrlResponseModel
> = getKnowledgeBaseSummaryUrlResponseModelResponse as unknown as core.serialization.Schema<
  GetKnowledgeBaseSummaryUrlResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryUrlResponseModel
>;

export declare namespace GetKnowledgeBaseSummaryUrlResponseModel {
  export interface Raw {
    id: string;
    name: string;
    metadata: KnowledgeBaseDocumentMetadataResponseModel.Raw;
    supported_usages: DocumentUsageModeEnum.Raw[];
    access_info: ResourceAccessInfo.Raw;
    folder_parent_id?: string | null;
    chunking_override?: ChunkingOverride.Raw | null;
    folder_path?: KnowledgeBaseFolderPathSegmentSummaryResponseModel.Raw[] | null;
    dependent_agents: GetKnowledgeBaseSummaryUrlResponseModelDependentAgentsItem.Raw[];
    type: GetKnowledgeBaseSummaryUrlResponseModelType.Raw;
    url: string;
    auto_sync_info?: AutoSyncInfo.Raw | null;
  }
}
