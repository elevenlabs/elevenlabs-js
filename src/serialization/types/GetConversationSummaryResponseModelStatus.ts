import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getConversationSummaryResponseModelStatus } from '../../api/types/GetConversationSummaryResponseModelStatus';

export const GetConversationSummaryResponseModelStatus: core.serialization.Schema<
  GetConversationSummaryResponseModelStatus.Raw,
  ElevenLabs.GetConversationSummaryResponseModelStatus
> = getConversationSummaryResponseModelStatus;

export declare namespace GetConversationSummaryResponseModelStatus {
  export type Raw = 'initiated' | 'in-progress' | 'processing' | 'done' | 'failed';
}
