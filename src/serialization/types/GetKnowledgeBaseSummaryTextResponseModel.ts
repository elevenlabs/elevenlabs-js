import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseSummaryTextResponseModelRequest,
  getKnowledgeBaseSummaryTextResponseModelResponse,
} from '../../api/types/GetKnowledgeBaseSummaryTextResponseModel';
import type { ChunkingOverride } from './ChunkingOverride';
import type { DocumentUsageModeEnum } from './DocumentUsageModeEnum';
import type { GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem } from './GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem';
import type { GetKnowledgeBaseSummaryTextResponseModelType } from './GetKnowledgeBaseSummaryTextResponseModelType';
import type { KnowledgeBaseDocumentMetadataResponseModel } from './KnowledgeBaseDocumentMetadataResponseModel';
import type { KnowledgeBaseFolderPathSegmentSummaryResponseModel } from './KnowledgeBaseFolderPathSegmentSummaryResponseModel';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const GetKnowledgeBaseSummaryTextResponseModel: core.serialization.Schema<
  GetKnowledgeBaseSummaryTextResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryTextResponseModel
> = getKnowledgeBaseSummaryTextResponseModelResponse as unknown as core.serialization.Schema<
  GetKnowledgeBaseSummaryTextResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseSummaryTextResponseModel
>;

export declare namespace GetKnowledgeBaseSummaryTextResponseModel {
  export interface Raw {
    id: string;
    name: string;
    metadata: KnowledgeBaseDocumentMetadataResponseModel.Raw;
    supported_usages: DocumentUsageModeEnum.Raw[];
    access_info: ResourceAccessInfo.Raw;
    folder_parent_id?: string | null;
    chunking_override?: ChunkingOverride.Raw | null;
    folder_path?: KnowledgeBaseFolderPathSegmentSummaryResponseModel.Raw[] | null;
    dependent_agents: GetKnowledgeBaseSummaryTextResponseModelDependentAgentsItem.Raw[];
    type: GetKnowledgeBaseSummaryTextResponseModelType.Raw;
  }
}
