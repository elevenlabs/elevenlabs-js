import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentSummaryBatchSuccessfulResponseModelRequest,
  agentSummaryBatchSuccessfulResponseModelResponse,
} from '../../api/types/AgentSummaryBatchSuccessfulResponseModel';
import type { AgentSummaryBatchSuccessfulResponseModelStatus } from './AgentSummaryBatchSuccessfulResponseModelStatus';
import type { AgentSummaryResponseModel } from './AgentSummaryResponseModel';

export const AgentSummaryBatchSuccessfulResponseModel: core.serialization.Schema<
  AgentSummaryBatchSuccessfulResponseModel.Raw,
  ElevenLabs.AgentSummaryBatchSuccessfulResponseModel
> = agentSummaryBatchSuccessfulResponseModelResponse as unknown as core.serialization.Schema<
  AgentSummaryBatchSuccessfulResponseModel.Raw,
  ElevenLabs.AgentSummaryBatchSuccessfulResponseModel
>;

export declare namespace AgentSummaryBatchSuccessfulResponseModel {
  export interface Raw {
    status: AgentSummaryBatchSuccessfulResponseModelStatus.Raw;
    data: AgentSummaryResponseModel.Raw;
  }
}
