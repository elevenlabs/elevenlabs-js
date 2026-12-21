import * as core from '../../core';

export const ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType = {
  Workflow: 'workflow',
} as const;

export type ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType =
  (typeof ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType)[keyof typeof ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType];

export const conversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutputType
> = core.serialization.stringLiteral('workflow');
