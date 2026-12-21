import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  initiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemRequest,
  initiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemResponse,
} from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem';
import type { ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType } from './ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType';
import type { ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode } from './ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode';

export const ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem
> = initiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemResponse;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem {
  export interface Raw {
    type: ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType.Raw;
    name: string;
    id: string;
    usage_mode?: ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode.Raw | null;
  }
}
