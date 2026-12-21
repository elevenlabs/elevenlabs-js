import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationInitiationClientDataConversationConfigOverrideAgentPromptRequest,
  conversationInitiationClientDataConversationConfigOverrideAgentPromptResponse,
} from '../../api/types/ConversationInitiationClientDataConversationConfigOverrideAgentPrompt';
import type { ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem } from './ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem';
import type { ConversationInitiationClientDataConversationConfigOverrideAgentPromptLlm } from './ConversationInitiationClientDataConversationConfigOverrideAgentPromptLlm';
import type { ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort } from './ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort';

export const ConversationInitiationClientDataConversationConfigOverrideAgentPrompt: core.serialization.Schema<
  ConversationInitiationClientDataConversationConfigOverrideAgentPrompt.Raw,
  ElevenLabs.ConversationInitiationClientDataConversationConfigOverrideAgentPrompt
> = conversationInitiationClientDataConversationConfigOverrideAgentPromptResponse;

export declare namespace ConversationInitiationClientDataConversationConfigOverrideAgentPrompt {
  export interface Raw {
    prompt?: string | null;
    llm?: ConversationInitiationClientDataConversationConfigOverrideAgentPromptLlm.Raw | null;
    reasoning_effort?: ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort.Raw | null;
    tool_ids?: string[] | null;
    tool_ids_strict?: boolean | null;
    native_mcp_server_ids?: string[] | null;
    knowledge_base?:
      | ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem.Raw[]
      | null;
  }
}
