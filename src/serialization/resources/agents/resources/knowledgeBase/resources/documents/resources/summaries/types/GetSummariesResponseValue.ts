import type * as ElevenLabs from '../../../../../../../../../../api';
import * as core from '../../../../../../../../../../core';
import {
  getSummariesResponseValueRequest,
  getSummariesResponseValueResponse,
} from '../../../../../../../../../../api/resources/agents/resources/knowledgeBase/resources/documents/resources/summaries/types/GetSummariesResponseValue';
import type { BatchFailureResponseModel as _BatchFailureResponseModel } from '../../../../../../../../../types/BatchFailureResponseModel';
import type { KnowledgeBaseSummaryBatchSuccessfulResponseModel as _KnowledgeBaseSummaryBatchSuccessfulResponseModel } from '../../../../../../../../../types/KnowledgeBaseSummaryBatchSuccessfulResponseModel';

export const GetSummariesResponseValue: core.serialization.Schema<
  GetSummariesResponseValue.Raw,
  ElevenLabs.agents.knowledgeBase.documents.summaries.GetSummariesResponseValue
> = getSummariesResponseValueResponse;

export declare namespace GetSummariesResponseValue {
  export type Raw = GetSummariesResponseValue.Success | GetSummariesResponseValue.Failure;

  export interface Success extends _KnowledgeBaseSummaryBatchSuccessfulResponseModel.Raw {
    status: 'success';
  }
  export interface Failure extends _BatchFailureResponseModel.Raw {
    status: 'failure';
  }
}
