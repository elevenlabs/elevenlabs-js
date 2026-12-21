import * as core from '../../core';

/**
 * Configuration for soft timeout functionality during LLM response generation.
 */
export interface SoftTimeoutConfig {
  /** Time in seconds before showing the predefined message while waiting for LLM response. Set to -1 to disable. */
  timeoutSeconds?: number;
  /** Message to show when the first soft timeout is reached while waiting for LLM response. Supports dynamic variables (e.g., {{system__time}}, {{custom_variable}}). */
  message?: string;
  /** Extra static filler messages for subsequent soft timeouts in the same LLM generation. The first timeout uses `message`. If fewer messages are configured than `max_soft_timeouts_per_generation`, the last configured message is repeated; otherwise a built-in filler is used. */
  additionalSoftTimeoutMessages?: string[];
  /** If enabled, the soft timeout message will be generated dynamically instead of using the static message. */
  useLlmGeneratedMessage?: boolean;
  /** If enabled, shuffle the order of static soft timeout messages once at the start of each turn. Only applies when use_llm_generated_message is false. */
  randomizeFillers?: boolean;
  /** Maximum filler messages while waiting for a single LLM response. Fires every timeout_seconds until the LLM streams content or this limit is reached. */
  maxSoftTimeoutsPerGeneration?: number;
  /** If enabled, leave a short pause after a filler message before the agent's response, so the two do not run together. */
  pauseAfterFiller?: boolean;
  /** Custom prompt for generating the soft timeout filler message when use_llm_generated_message is enabled. Recent conversation context is provided as a separate user message. If not set, the default prompt will be used. Supports dynamic variables (e.g., {{system__time}}, {{custom_variable}}). */
  llmGeneratedMessagePromptOverride?: string;
  /** When true, soft timeout fillers are suppressed until the conversation has at least one real user message. Prevents fillers during the agent's opening turn (e.g. workflow generate-immediately / tool calls before the user speaks). */
  disableUntilFirstUserMessage?: boolean;
}
/**
 * zurg schema for the SoftTimeoutConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const softTimeoutConfig: core.serialization.Schema<any, SoftTimeoutConfig> =
  core.serialization.object({
    timeoutSeconds: core.serialization.property(
      'timeout_seconds',
      core.serialization.number().optional(),
    ),
    message: core.serialization.string().optional(),
    additionalSoftTimeoutMessages: core.serialization.property(
      'additional_soft_timeout_messages',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    useLlmGeneratedMessage: core.serialization.property(
      'use_llm_generated_message',
      core.serialization.boolean().optional(),
    ),
    randomizeFillers: core.serialization.property(
      'randomize_fillers',
      core.serialization.boolean().optional(),
    ),
    maxSoftTimeoutsPerGeneration: core.serialization.property(
      'max_soft_timeouts_per_generation',
      core.serialization.number().optional(),
    ),
    pauseAfterFiller: core.serialization.property(
      'pause_after_filler',
      core.serialization.boolean().optional(),
    ),
    llmGeneratedMessagePromptOverride: core.serialization.property(
      'llm_generated_message_prompt_override',
      core.serialization.string().optional(),
    ),
    disableUntilFirstUserMessage: core.serialization.property(
      'disable_until_first_user_message',
      core.serialization.boolean().optional(),
    ),
  });
export const softTimeoutConfigResponse = softTimeoutConfig;
export const softTimeoutConfigRequest = softTimeoutConfig;
