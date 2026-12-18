import * as core from '../../core';
import {
  PromptAgentApiModelOverrideConfig,
  promptAgentApiModelOverrideConfig,
} from './PromptAgentApiModelOverrideConfig';

export interface AgentConfigOverrideConfig {
  /** Whether to allow overriding the first_message field. */
  firstMessage?: boolean;
  /** Whether to allow overriding the language field. */
  language?: boolean;
  /** Whether to allow overriding the max_conversation_duration_message field. */
  maxConversationDurationMessage?: boolean;
  prompt?: PromptAgentApiModelOverrideConfig;
}
/**
 * zurg schema for the AgentConfigOverrideConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentConfigOverrideConfig: core.serialization.Schema<any, AgentConfigOverrideConfig> =
  core.serialization.object({
    firstMessage: core.serialization.property(
      'first_message',
      core.serialization.boolean().optional(),
    ),
    language: core.serialization.boolean().optional(),
    maxConversationDurationMessage: core.serialization.property(
      'max_conversation_duration_message',
      core.serialization.boolean().optional(),
    ),
    prompt: core.serialization.lazy(() => promptAgentApiModelOverrideConfig).optional(),
  });
export const agentConfigOverrideConfigResponse = agentConfigOverrideConfig;
export const agentConfigOverrideConfigRequest = agentConfigOverrideConfig;
