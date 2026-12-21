import * as core from '../../core';
import { SubagentConfigOutput, subagentConfigOutput } from './SubagentConfigOutput';
import { PromptAgentApiModelOutput, promptAgentApiModelOutput } from './PromptAgentApiModelOutput';
import { BehaviorOverride, behaviorOverride } from './BehaviorOverride';

export interface AgentConfig {
  /** If non-empty, the first message the agent will say. If empty, the agent waits for the user to start the discussion. */
  firstMessage?: string;
  /** Language of the agent - used for ASR and TTS */
  language?: string;
  /** When enabled, the agent mixes English words and phrases into responses in Hindi, Malayalam, Telugu, or Kannada. */
  hinglishMode?: boolean;
  dynamicVariables?: unknown;
  /** If true, the user will not be able to interrupt the agent while the first message is being delivered. */
  disableFirstMessageInterruptions?: boolean;
  /** If non-empty, the message the agent will send when max conversation duration is reached. */
  maxConversationDurationMessage?: string;
  /** Per-channel response behavior overrides for text conversations. Built-in channel defaults apply when unset. */
  textBehaviorOverrides?: Record<string, BehaviorOverride>;
  subagentConfig?: SubagentConfigOutput;
  prompt?: PromptAgentApiModelOutput;
}
/**
 * zurg schema for the AgentConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentConfig: core.serialization.Schema<any, AgentConfig> = core.serialization.object({
  firstMessage: core.serialization.property(
    'first_message',
    core.serialization.string().optional(),
  ),
  language: core.serialization.string().optional(),
  hinglishMode: core.serialization.property(
    'hinglish_mode',
    core.serialization.boolean().optional(),
  ),
  dynamicVariables: core.serialization.property(
    'dynamic_variables',
    core.serialization.unknown().optional(),
  ),
  disableFirstMessageInterruptions: core.serialization.property(
    'disable_first_message_interruptions',
    core.serialization.boolean().optional(),
  ),
  maxConversationDurationMessage: core.serialization.property(
    'max_conversation_duration_message',
    core.serialization.string().optional(),
  ),
  textBehaviorOverrides: core.serialization.property(
    'text_behavior_overrides',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => behaviorOverride),
      )
      .optional(),
  ),
  subagentConfig: core.serialization.property(
    'subagent_config',
    core.serialization.lazy(() => subagentConfigOutput).optional(),
  ),
  prompt: core.serialization.lazy(() => promptAgentApiModelOutput).optional(),
});
export const agentConfigResponse = agentConfig;
export const agentConfigRequest = agentConfig;
