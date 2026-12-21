import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentSummaryBatchSuccessfulResponseModelStatus } from '../../api/types/AgentSummaryBatchSuccessfulResponseModelStatus';

export const AgentSummaryBatchSuccessfulResponseModelStatus: core.serialization.Schema<
  AgentSummaryBatchSuccessfulResponseModelStatus.Raw,
  ElevenLabs.AgentSummaryBatchSuccessfulResponseModelStatus
> = agentSummaryBatchSuccessfulResponseModelStatus;

export declare namespace AgentSummaryBatchSuccessfulResponseModelStatus {
  export type Raw = 'success';
}
