import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem } from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem';
import type { ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem } from './ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem';

export const ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBase: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBase.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBase
> = core.serialization.list(
  core.serialization.lazy(
    () => conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem,
  ),
);

export declare namespace ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBase {
  export type Raw =
    ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem.Raw[];
}
