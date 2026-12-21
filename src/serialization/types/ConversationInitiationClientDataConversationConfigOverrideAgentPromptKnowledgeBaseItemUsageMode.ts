import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode } from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode';

export const ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode
> = conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode {
  export type Raw = 'prompt' | 'auto';
}
