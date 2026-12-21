import * as core from '../../core';
import {
  AgentSummaryBatchSuccessfulResponseModelStatus,
  agentSummaryBatchSuccessfulResponseModelStatus,
} from './AgentSummaryBatchSuccessfulResponseModelStatus';
import { AgentSummaryResponseModel, agentSummaryResponseModel } from './AgentSummaryResponseModel';

export interface AgentSummaryBatchSuccessfulResponseModel {
  status: 'success';
  data: AgentSummaryResponseModel;
}
/**
 * zurg schema for the AgentSummaryBatchSuccessfulResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentSummaryBatchSuccessfulResponseModel: core.serialization.Schema<
  any,
  AgentSummaryBatchSuccessfulResponseModel
> = core.serialization.object({
  data: core.serialization.lazy(() => agentSummaryResponseModel),
}) as unknown as core.serialization.Schema<any, AgentSummaryBatchSuccessfulResponseModel>;
export const agentSummaryBatchSuccessfulResponseModelResponse =
  agentSummaryBatchSuccessfulResponseModel;
export const agentSummaryBatchSuccessfulResponseModelRequest =
  agentSummaryBatchSuccessfulResponseModel;
