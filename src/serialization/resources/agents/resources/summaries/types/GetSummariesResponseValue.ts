import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  getSummariesResponseValueRequest,
  getSummariesResponseValueResponse,
} from '../../../../../../api/resources/agents/resources/summaries/types/GetSummariesResponseValue';
import type { AgentSummaryBatchSuccessfulResponseModel as _AgentSummaryBatchSuccessfulResponseModel } from '../../../../../types/AgentSummaryBatchSuccessfulResponseModel';
import type { BatchFailureResponseModel as _BatchFailureResponseModel } from '../../../../../types/BatchFailureResponseModel';

export const GetSummariesResponseValue: core.serialization.Schema<
  GetSummariesResponseValue.Raw,
  ElevenLabs.agents.summaries.GetSummariesResponseValue
> = getSummariesResponseValueResponse;

export declare namespace GetSummariesResponseValue {
  export type Raw = GetSummariesResponseValue.Success | GetSummariesResponseValue.Failure;

  export interface Success extends _AgentSummaryBatchSuccessfulResponseModel.Raw {
    status: 'success';
  }
  export interface Failure extends _BatchFailureResponseModel.Raw {
    status: 'failure';
  }
}
