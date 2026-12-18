import * as core from '../../core';
import {
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType,
  conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType,
} from './ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType';
import {
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode,
  conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode,
} from './ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode';

export interface ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem {
  /** The type of the knowledge base */
  type: ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType;
  /** The name of the knowledge base */
  name: string;
  /** The ID of the knowledge base */
  id: string;
  /** The usage mode of the knowledge base */
  usageMode?: ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode;
}
/**
 * zurg schema for the ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem
> = core.serialization.object({
  type: core.serialization.lazy(
    () =>
      conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemType,
  ),
  name: core.serialization.string(),
  id: core.serialization.string(),
  usageMode: core.serialization.property(
    'usage_mode',
    core.serialization
      .lazy(
        () =>
          conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemUsageMode,
      )
      .optional(),
  ),
});
export const initiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemResponse =
  conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem;
export const initiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemRequest =
  conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem;
