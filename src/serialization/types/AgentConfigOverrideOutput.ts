import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentConfigOverrideOutputRequest,
  agentConfigOverrideOutputResponse,
} from '../../api/types/AgentConfigOverrideOutput';
import type { PromptAgentApiModelOverrideOutput } from './PromptAgentApiModelOverrideOutput';

export const AgentConfigOverrideOutput: core.serialization.Schema<
  AgentConfigOverrideOutput.Raw,
  ElevenLabs.AgentConfigOverrideOutput
> = agentConfigOverrideOutputResponse;

export declare namespace AgentConfigOverrideOutput {
  export interface Raw {
    first_message?: string | null;
    language?: string | null;
    max_conversation_duration_message?: string | null;
    prompt?: PromptAgentApiModelOverrideOutput.Raw | null;
  }
}
