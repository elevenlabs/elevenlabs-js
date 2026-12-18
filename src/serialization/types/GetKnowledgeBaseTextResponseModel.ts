import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getKnowledgeBaseTextResponseModelRequest,
  getKnowledgeBaseTextResponseModelResponse,
} from '../../api/types/GetKnowledgeBaseTextResponseModel';
import type { ChunkingOverride } from './ChunkingOverride';
import type { ContentFormat } from './ContentFormat';
import type { DocumentUsageModeEnum } from './DocumentUsageModeEnum';
import type { GetKnowledgeBaseTextResponseModelType } from './GetKnowledgeBaseTextResponseModelType';
import type { KnowledgeBaseDocumentMetadataResponseModel } from './KnowledgeBaseDocumentMetadataResponseModel';
import type { KnowledgeBaseFolderPathSegmentResponseModel } from './KnowledgeBaseFolderPathSegmentResponseModel';
import type { ResourceAccessInfo } from './ResourceAccessInfo';

export const GetKnowledgeBaseTextResponseModel: core.serialization.Schema<
  GetKnowledgeBaseTextResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseTextResponseModel
> = getKnowledgeBaseTextResponseModelResponse as unknown as core.serialization.Schema<
  GetKnowledgeBaseTextResponseModel.Raw,
  ElevenLabs.GetKnowledgeBaseTextResponseModel
>;

export declare namespace GetKnowledgeBaseTextResponseModel {
  export interface Raw {
    id: string;
    name: string;
    metadata: KnowledgeBaseDocumentMetadataResponseModel.Raw;
    supported_usages: DocumentUsageModeEnum.Raw[];
    access_info: ResourceAccessInfo.Raw;
    folder_parent_id?: string | null;
    chunking_override?: ChunkingOverride.Raw | null;
    folder_path?: KnowledgeBaseFolderPathSegmentResponseModel.Raw[] | null;
    type: GetKnowledgeBaseTextResponseModelType.Raw;
    extracted_inner_html: string;
    content_format?: ContentFormat.Raw | null;
  }
}
