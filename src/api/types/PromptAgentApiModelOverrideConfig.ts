import * as core from '../../core';

export interface PromptAgentApiModelOverrideConfig {
  /** Whether to allow overriding the prompt field. */
  prompt?: boolean;
  /** Whether to allow overriding the llm field. */
  llm?: boolean;
  /** Whether to allow overriding the reasoning_effort field. */
  reasoningEffort?: boolean;
  /** Whether to allow overriding the tool_ids field. */
  toolIds?: boolean;
  /** Whether to allow overriding the tool_ids_strict field. */
  toolIdsStrict?: boolean;
  /** Whether to allow overriding the native_mcp_server_ids field. */
  nativeMcpServerIds?: boolean;
  /** Whether to allow overriding the knowledge_base field. */
  knowledgeBase?: boolean;
}
/**
 * zurg schema for the PromptAgentApiModelOverrideConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const promptAgentApiModelOverrideConfig: core.serialization.Schema<
  any,
  PromptAgentApiModelOverrideConfig
> = core.serialization.object({
  prompt: core.serialization.boolean().optional(),
  llm: core.serialization.boolean().optional(),
  reasoningEffort: core.serialization.property(
    'reasoning_effort',
    core.serialization.boolean().optional(),
  ),
  toolIds: core.serialization.property('tool_ids', core.serialization.boolean().optional()),
  toolIdsStrict: core.serialization.property(
    'tool_ids_strict',
    core.serialization.boolean().optional(),
  ),
  nativeMcpServerIds: core.serialization.property(
    'native_mcp_server_ids',
    core.serialization.boolean().optional(),
  ),
  knowledgeBase: core.serialization.property(
    'knowledge_base',
    core.serialization.boolean().optional(),
  ),
});
export const promptAgentApiModelOverrideConfigResponse = promptAgentApiModelOverrideConfig;
export const promptAgentApiModelOverrideConfigRequest = promptAgentApiModelOverrideConfig;
