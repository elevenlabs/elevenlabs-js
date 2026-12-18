import * as core from '../../core';
import {
  PromptAgentApiModelOverrideInput,
  promptAgentApiModelOverrideInput,
} from './PromptAgentApiModelOverrideInput';

export interface AgentConfigOverrideInput {
  /** If non-empty, the first message the agent will say. If empty, the agent waits for the user to start the discussion. */
  firstMessage?: string;
  /** Language of the agent - used for ASR and TTS */
  language?: string;
  /** If non-empty, the message the agent will send when max conversation duration is reached. */
  maxConversationDurationMessage?: string;
  /** The prompt for the agent */
  prompt?: PromptAgentApiModelOverrideInput;
}
/**
 * zurg schema for the AgentConfigOverrideInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentConfigOverrideInput: core.serialization.Schema<any, AgentConfigOverrideInput> =
  core.serialization.object({
    firstMessage: core.serialization.property(
      'first_message',
      core.serialization.string().optional(),
    ),
    language: core.serialization.string().optional(),
    maxConversationDurationMessage: core.serialization.property(
      'max_conversation_duration_message',
      core.serialization.string().optional(),
    ),
    prompt: core.serialization.lazy(() => promptAgentApiModelOverrideInput).optional(),
  });
export const agentConfigOverrideInputResponse = agentConfigOverrideInput;
export const agentConfigOverrideInputRequest = agentConfigOverrideInput;
