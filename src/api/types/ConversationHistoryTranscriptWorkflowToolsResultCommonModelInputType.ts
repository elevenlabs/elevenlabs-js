import * as core from '../../core';

export const ConversationHistoryTranscriptWorkflowToolsResultCommonModelInputType = {
  Workflow: 'workflow',
} as const;

export type ConversationHistoryTranscriptWorkflowToolsResultCommonModelInputType =
  (typeof ConversationHistoryTranscriptWorkflowToolsResultCommonModelInputType)[keyof typeof ConversationHistoryTranscriptWorkflowToolsResultCommonModelInputType];

export const conversationHistoryTranscriptWorkflowToolsResultCommonModelInputType: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptWorkflowToolsResultCommonModelInputType
> = core.serialization.stringLiteral('workflow');
