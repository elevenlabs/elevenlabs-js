import * as core from '../../core';
import {
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptLlm,
  conversationInitiationClientDataConversationConfigOverrideAgentPromptLlm,
} from './ConversationInitiationClientDataConversationConfigOverrideAgentPromptLlm';
import {
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort,
  conversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort,
} from './ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort';
import {
  ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem,
  conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem,
} from './ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem';

/**
 * The prompt for the agent
 */
export interface ConversationInitiationClientDataConversationConfigOverrideAgentPrompt {
  /** The prompt for the agent */
  prompt?: string;
  /** The LLM to query with the prompt and the chat history. If using data residency, the LLM must be supported in the data residency environment */
  llm?: ConversationInitiationClientDataConversationConfigOverrideAgentPromptLlm;
  /** Reasoning effort of the model. Only available for some models. */
  reasoningEffort?: ConversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort;
  /** A list of IDs of tools used by the agent */
  toolIds?: string[];
  /** Only applies as a conversation override, allowed whenever tool_ids may be overridden. When true, the overridden tool_ids is the full list of tools allowed in the conversation, including tools on workflow nodes. Ignored when set on the agent. */
  toolIdsStrict?: boolean;
  /** A list of Native MCP server ids to be used by the agent */
  nativeMcpServerIds?: string[];
  /** A list of knowledge bases to be used by the agent */
  knowledgeBase?: ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem[];
}
/**
 * zurg schema for the ConversationInitiationClientDataConversationConfigOverrideAgentPrompt model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataConversationConfigOverrideAgentPrompt: core.serialization.Schema<
  any,
  ConversationInitiationClientDataConversationConfigOverrideAgentPrompt
> = core.serialization.object({
  prompt: core.serialization.string().optional(),
  llm: core.serialization
    .lazy(() => conversationInitiationClientDataConversationConfigOverrideAgentPromptLlm)
    .optional(),
  reasoningEffort: core.serialization.property(
    'reasoning_effort',
    core.serialization
      .lazy(
        () => conversationInitiationClientDataConversationConfigOverrideAgentPromptReasoningEffort,
      )
      .optional(),
  ),
  toolIds: core.serialization.property(
    'tool_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  toolIdsStrict: core.serialization.property(
    'tool_ids_strict',
    core.serialization.boolean().optional(),
  ),
  nativeMcpServerIds: core.serialization.property(
    'native_mcp_server_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  knowledgeBase: core.serialization.property(
    'knowledge_base',
    core.serialization
      .list(
        core.serialization.lazy(
          () =>
            conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem,
        ),
      )
      .optional(),
  ),
});
export const conversationInitiationClientDataConversationConfigOverrideAgentPromptResponse =
  conversationInitiationClientDataConversationConfigOverrideAgentPrompt;
export const conversationInitiationClientDataConversationConfigOverrideAgentPromptRequest =
  conversationInitiationClientDataConversationConfigOverrideAgentPrompt;
