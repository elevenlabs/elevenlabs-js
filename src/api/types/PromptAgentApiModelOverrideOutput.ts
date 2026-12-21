import * as core from '../../core';
import { Llm, llm } from './Llm';
import { LlmReasoningEffort, llmReasoningEffort } from './LlmReasoningEffort';
import { KnowledgeBaseLocator, knowledgeBaseLocator } from './KnowledgeBaseLocator';

export interface PromptAgentApiModelOverrideOutput {
  /** The prompt for the agent */
  prompt?: string;
  /** The LLM to query with the prompt and the chat history. If using data residency, the LLM must be supported in the data residency environment */
  llm?: Llm;
  /** Reasoning effort of the model. Only available for some models. */
  reasoningEffort?: LlmReasoningEffort;
  /** A list of IDs of tools used by the agent */
  toolIds?: string[];
  /** Only applies as a conversation override, allowed whenever tool_ids may be overridden. When true, the overridden tool_ids is the full list of tools allowed in the conversation, including tools on workflow nodes. Ignored when set on the agent. */
  toolIdsStrict?: boolean;
  /** A list of Native MCP server ids to be used by the agent */
  nativeMcpServerIds?: string[];
  /** A list of knowledge bases to be used by the agent */
  knowledgeBase?: KnowledgeBaseLocator[];
}
/**
 * zurg schema for the PromptAgentApiModelOverrideOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const promptAgentApiModelOverrideOutput: core.serialization.Schema<
  any,
  PromptAgentApiModelOverrideOutput
> = core.serialization.object({
  prompt: core.serialization.string().optional(),
  llm: core.serialization.lazy(() => llm).optional(),
  reasoningEffort: core.serialization.property(
    'reasoning_effort',
    core.serialization.lazy(() => llmReasoningEffort).optional(),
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
    core.serialization.list(core.serialization.lazy(() => knowledgeBaseLocator)).optional(),
  ),
});
export const promptAgentApiModelOverrideOutputResponse = promptAgentApiModelOverrideOutput;
export const promptAgentApiModelOverrideOutputRequest = promptAgentApiModelOverrideOutput;
