import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType } from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType';

export const ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType
> = conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType {
  export type Raw = 'file' | 'url' | 'text' | 'folder';
}
