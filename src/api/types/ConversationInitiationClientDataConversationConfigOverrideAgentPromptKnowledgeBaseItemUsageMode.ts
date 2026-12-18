import * as core from '../../core';

export const ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode =
  {
    Prompt: 'prompt',
    Auto: 'auto',
  } as const;

export type ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode =
  (typeof ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode)[keyof typeof ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode];

export const conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode
> = core.serialization.enum_(['prompt', 'auto']);
