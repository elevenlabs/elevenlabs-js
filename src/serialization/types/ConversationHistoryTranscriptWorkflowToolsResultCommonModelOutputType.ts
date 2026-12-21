import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType } from '../../api/types/ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType';

export const ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType: core.serialization.Schema<
  ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType.Raw,
  ElevenLabs.ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType
> = conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType;

export declare namespace ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType {
  export type Raw = 'workflow';
}
