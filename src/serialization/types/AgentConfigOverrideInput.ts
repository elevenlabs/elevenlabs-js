import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentConfigOverrideInputRequest,
  agentConfigOverrideInputResponse,
} from '../../api/types/AgentConfigOverrideInput';
import type { PromptAgentApiModelOverrideInput } from './PromptAgentApiModelOverrideInput';

export const AgentConfigOverrideInput: core.serialization.Schema<
  AgentConfigOverrideInput.Raw,
  ElevenLabs.AgentConfigOverrideInput
> = agentConfigOverrideInputResponse;

export declare namespace AgentConfigOverrideInput {
  export interface Raw {
    first_message?: string | null;
    language?: string | null;
    max_conversation_duration_message?: string | null;
    prompt?: PromptAgentApiModelOverrideInput.Raw | null;
  }
}
