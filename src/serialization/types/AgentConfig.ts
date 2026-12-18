import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentConfigRequest, agentConfigResponse } from '../../api/types/AgentConfig';
import type { BehaviorOverride } from './BehaviorOverride';
import type { PromptAgentApiModelOutput } from './PromptAgentApiModelOutput';
import type { SubagentConfigOutput } from './SubagentConfigOutput';
import type { DynamicVariablesConfigOutput } from '../../api/types/DynamicVariablesConfigOutput';

export const AgentConfig: core.serialization.Schema<AgentConfig.Raw, ElevenLabs.AgentConfig> =
  agentConfigResponse;

export declare namespace AgentConfig {
  export interface Raw {
    first_message?: string | null;
    language?: string | null;
    hinglish_mode?: boolean | null;
    dynamic_variables?: unknown | null;
    disable_first_message_interruptions?: boolean | null;
    max_conversation_duration_message?: string | null;
    text_behavior_overrides?: Record<string, BehaviorOverride.Raw> | null;
    subagent_config?: SubagentConfigOutput.Raw | null;
    prompt?: PromptAgentApiModelOutput.Raw | null;
  }
}
