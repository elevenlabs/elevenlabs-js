import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationSummaryResponseModelStatus } from '../../api/types/ConversationSummaryResponseModelStatus';

export const ConversationSummaryResponseModelStatus: core.serialization.Schema<
  ConversationSummaryResponseModelStatus.Raw,
  ElevenLabs.ConversationSummaryResponseModelStatus
> = conversationSummaryResponseModelStatus;

export declare namespace ConversationSummaryResponseModelStatus {
  export type Raw = 'initiated' | 'in-progress' | 'processing' | 'done' | 'failed';
}
