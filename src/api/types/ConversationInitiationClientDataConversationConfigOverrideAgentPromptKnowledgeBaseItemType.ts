import * as core from '../../core';

export const ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType =
  {
    File: 'file',
    Url: 'url',
    Text: 'text',
    Folder: 'folder',
  } as const;

export type ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType =
  (typeof ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType)[keyof typeof ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType];

export const conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType
> = core.serialization.enum_(['file', 'url', 'text', 'folder']);
