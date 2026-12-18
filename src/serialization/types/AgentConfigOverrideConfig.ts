import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentConfigOverrideConfigRequest,
  agentConfigOverrideConfigResponse,
} from '../../api/types/AgentConfigOverrideConfig';
import type { PromptAgentApiModelOverrideConfig } from './PromptAgentApiModelOverrideConfig';

export const AgentConfigOverrideConfig: core.serialization.Schema<
  AgentConfigOverrideConfig.Raw,
  ElevenLabs.AgentConfigOverrideConfig
> = agentConfigOverrideConfigResponse;

export declare namespace AgentConfigOverrideConfig {
  export interface Raw {
    first_message?: boolean | null;
    language?: boolean | null;
    max_conversation_duration_message?: boolean | null;
    prompt?: PromptAgentApiModelOverrideConfig.Raw | null;
  }
}
