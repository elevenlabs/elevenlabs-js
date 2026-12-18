import * as core from '../../core';
import { Llm, llm } from './Llm';
import { LlmReasoningEffort, llmReasoningEffort } from './LlmReasoningEffort';
import { LlmServiceTier, llmServiceTier } from './LlmServiceTier';
import {
  BuiltInToolsWorkflowOverrideOutput,
  builtInToolsWorkflowOverrideOutput,
} from './BuiltInToolsWorkflowOverrideOutput';
import { KnowledgeBaseLocator, knowledgeBaseLocator } from './KnowledgeBaseLocator';
import { CustomLlm, customLlm } from './CustomLlm';
import {
  RagConfigWorkflowOverrideOutput,
  ragConfigWorkflowOverrideOutput,
} from './RagConfigWorkflowOverrideOutput';
import {
  PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig,
  promptAgentApiModelWorkflowOverrideOutputBackupLlmConfig,
} from './PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig';
import {
  PromptAgentApiModelWorkflowOverrideOutputToolsItem,
  promptAgentApiModelWorkflowOverrideOutputToolsItem,
} from './PromptAgentApiModelWorkflowOverrideOutputToolsItem';

export interface PromptAgentApiModelWorkflowOverrideOutput {
  /** The prompt for the agent */
  prompt?: string;
  /** The LLM to query with the prompt and the chat history. If using data residency, the LLM must be supported in the data residency environment */
  llm?: Llm;
  /** Reasoning effort of the model. Only available for some models. */
  reasoningEffort?: LlmReasoningEffort;
  /** Service tier of the model, trading a per-token price premium for higher token throughput. Only available for some models. */
  serviceTier?: LlmServiceTier;
  /** Max number of tokens used for thinking. Use 0 to turn off if supported by the model. */
  thinkingBudget?: number;
  /** Enable model reasoning summaries. When disabled, we do not request summaries from provider if possible for faster TTFB. Not ZRM compatible. */
  enableReasoningSummary?: boolean;
  /** The temperature for the LLM. Defaults to 0. Set to null to omit the parameter from the LLM request entirely (useful for custom LLMs that reject the temperature field). */
  temperature?: number;
  /** If greater than 0, maximum number of tokens the LLM can predict */
  maxTokens?: number;
  /** A list of IDs of tools used by the agent */
  toolIds?: string[];
  /** Only applies as a conversation override, allowed whenever tool_ids may be overridden. When true, the overridden tool_ids is the full list of tools allowed in the conversation, including tools on workflow nodes. Ignored when set on the agent. */
  toolIdsStrict?: boolean;
  /** Built-in system tools to be used by the agent */
  builtInTools?: BuiltInToolsWorkflowOverrideOutput;
  /** Enable parallel tool calling. When enabled, the agent can execute multiple tools in parallel within a single turn. Not supported by all models. */
  enableParallelToolCalls?: boolean;
  /** A list of MCP server ids to be used by the agent */
  mcpServerIds?: string[];
  /** A list of Native MCP server ids to be used by the agent */
  nativeMcpServerIds?: string[];
  /** A list of knowledge bases to be used by the agent */
  knowledgeBase?: KnowledgeBaseLocator[];
  /** Definition for a custom LLM if LLM field is set to 'CUSTOM_LLM' */
  customLlm?: CustomLlm;
  /** Whether to remove the default personality lines from the system prompt */
  ignoreDefaultPersonality?: boolean;
  /** Configuration for RAG */
  rag?: RagConfigWorkflowOverrideOutput;
  /** Timezone for displaying current time in system prompt. If set, the current time will be included in the system prompt using this timezone. Must be a valid timezone name (e.g., 'America/New_York', 'Europe/London', 'UTC'). Recommended for accurate time-aware responses; without this, the agent has no knowledge of the current date/time unless you provide it via dynamic variables or tools, which can lead to incorrect or hallucinated time references. */
  timezone?: string;
  /** Configuration for backup LLM cascading. Can be disabled, use system defaults, or specify custom order. */
  backupLlmConfig?: PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig;
  /** Time in seconds before cascading to backup LLM. Must be between 2 and 15 seconds. */
  cascadeTimeoutSeconds?: number;
  /** A list of tools that the agent can use over the course of the conversation, use tool_ids instead */
  tools?: PromptAgentApiModelWorkflowOverrideOutputToolsItem[];
}
/**
 * zurg schema for the PromptAgentApiModelWorkflowOverrideOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const promptAgentApiModelWorkflowOverrideOutput: core.serialization.Schema<
  any,
  PromptAgentApiModelWorkflowOverrideOutput
> = core.serialization.object({
  prompt: core.serialization.string().optional(),
  llm: core.serialization.lazy(() => llm).optional(),
  reasoningEffort: core.serialization.property(
    'reasoning_effort',
    core.serialization.lazy(() => llmReasoningEffort).optional(),
  ),
  serviceTier: core.serialization.property(
    'service_tier',
    core.serialization.lazy(() => llmServiceTier).optional(),
  ),
  thinkingBudget: core.serialization.property(
    'thinking_budget',
    core.serialization.number().optional(),
  ),
  enableReasoningSummary: core.serialization.property(
    'enable_reasoning_summary',
    core.serialization.boolean().optional(),
  ),
  temperature: core.serialization.number().optional(),
  maxTokens: core.serialization.property('max_tokens', core.serialization.number().optional()),
  toolIds: core.serialization.property(
    'tool_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  toolIdsStrict: core.serialization.property(
    'tool_ids_strict',
    core.serialization.boolean().optional(),
  ),
  builtInTools: core.serialization.property(
    'built_in_tools',
    core.serialization.lazy(() => builtInToolsWorkflowOverrideOutput).optional(),
  ),
  enableParallelToolCalls: core.serialization.property(
    'enable_parallel_tool_calls',
    core.serialization.boolean().optional(),
  ),
  mcpServerIds: core.serialization.property(
    'mcp_server_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  nativeMcpServerIds: core.serialization.property(
    'native_mcp_server_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  knowledgeBase: core.serialization.property(
    'knowledge_base',
    core.serialization.list(core.serialization.lazy(() => knowledgeBaseLocator)).optional(),
  ),
  customLlm: core.serialization.property(
    'custom_llm',
    core.serialization.lazy(() => customLlm).optional(),
  ),
  ignoreDefaultPersonality: core.serialization.property(
    'ignore_default_personality',
    core.serialization.boolean().optional(),
  ),
  rag: core.serialization.lazy(() => ragConfigWorkflowOverrideOutput).optional(),
  timezone: core.serialization.string().optional(),
  backupLlmConfig: core.serialization.property(
    'backup_llm_config',
    core.serialization
      .lazy(() => promptAgentApiModelWorkflowOverrideOutputBackupLlmConfig)
      .optional(),
  ),
  cascadeTimeoutSeconds: core.serialization.property(
    'cascade_timeout_seconds',
    core.serialization.number().optional(),
  ),
  tools: core.serialization
    .list(core.serialization.lazy(() => promptAgentApiModelWorkflowOverrideOutputToolsItem))
    .optional(),
});
export const promptAgentApiModelWorkflowOverrideOutputResponse =
  promptAgentApiModelWorkflowOverrideOutput;
export const promptAgentApiModelWorkflowOverrideOutputRequest =
  promptAgentApiModelWorkflowOverrideOutput;
