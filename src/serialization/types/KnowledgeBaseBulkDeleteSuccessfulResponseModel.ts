import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  knowledgeBaseBulkDeleteSuccessfulResponseModelRequest,
  knowledgeBaseBulkDeleteSuccessfulResponseModelResponse,
} from '../../api/types/KnowledgeBaseBulkDeleteSuccessfulResponseModel';
import type { KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus } from './KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus';
import type { KnowledgeBaseDeletedResponseModel } from './KnowledgeBaseDeletedResponseModel';

export const KnowledgeBaseBulkDeleteSuccessfulResponseModel: core.serialization.Schema<
  KnowledgeBaseBulkDeleteSuccessfulResponseModel.Raw,
  ElevenLabs.KnowledgeBaseBulkDeleteSuccessfulResponseModel
> = knowledgeBaseBulkDeleteSuccessfulResponseModelResponse as unknown as core.serialization.Schema<
  KnowledgeBaseBulkDeleteSuccessfulResponseModel.Raw,
  ElevenLabs.KnowledgeBaseBulkDeleteSuccessfulResponseModel
>;

export declare namespace KnowledgeBaseBulkDeleteSuccessfulResponseModel {
  export interface Raw {
    status: KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus.Raw;
    data: KnowledgeBaseDeletedResponseModel.Raw;
  }
}
