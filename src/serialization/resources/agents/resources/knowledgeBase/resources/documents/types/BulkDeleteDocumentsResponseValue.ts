import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bulkDeleteDocumentsResponseValueRequest,
  bulkDeleteDocumentsResponseValueResponse,
} from '../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/documents/types/BulkDeleteDocumentsResponseValue';
import type { BatchFailureResponseModel as _BatchFailureResponseModel } from '../../../../../../../types/BatchFailureResponseModel';
import type { KnowledgeBaseBulkDeleteSuccessfulResponseModel as _KnowledgeBaseBulkDeleteSuccessfulResponseModel } from '../../../../../../../types/KnowledgeBaseBulkDeleteSuccessfulResponseModel';

export const BulkDeleteDocumentsResponseValue: core.serialization.Schema<
  BulkDeleteDocumentsResponseValue.Raw,
  ElevenLabs.agents.knowledgeBase.documents.BulkDeleteDocumentsResponseValue
> = bulkDeleteDocumentsResponseValueResponse;

export declare namespace BulkDeleteDocumentsResponseValue {
  export type Raw =
    | BulkDeleteDocumentsResponseValue.Success
    | BulkDeleteDocumentsResponseValue.Failure;

  export interface Success extends _KnowledgeBaseBulkDeleteSuccessfulResponseModel.Raw {
    status: 'success';
  }
  export interface Failure extends _BatchFailureResponseModel.Raw {
    status: 'failure';
  }
}
