import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentConfigApiModelWorkflowOverrideOutputRequest,
  agentConfigApiModelWorkflowOverrideOutputResponse,
} from '../../api/types/AgentConfigApiModelWorkflowOverrideOutput';
import type { BehaviorOverride } from './BehaviorOverride';
import type { DynamicVariablesConfigWorkflowOverride } from './DynamicVariablesConfigWorkflowOverride';
import type { PromptAgentApiModelWorkflowOverrideOutput } from './PromptAgentApiModelWorkflowOverrideOutput';

export const AgentConfigApiModelWorkflowOverrideOutput: core.serialization.Schema<
  AgentConfigApiModelWorkflowOverrideOutput.Raw,
  ElevenLabs.AgentConfigApiModelWorkflowOverrideOutput
> = agentConfigApiModelWorkflowOverrideOutputResponse;

export declare namespace AgentConfigApiModelWorkflowOverrideOutput {
  export interface Raw {
    first_message?: string | null;
    language?: string | null;
    hinglish_mode?: boolean | null;
    dynamic_variables?: DynamicVariablesConfigWorkflowOverride.Raw | null;
    disable_first_message_interruptions?: boolean | null;
    max_conversation_duration_message?: string | null;
    text_behavior_overrides?: Record<string, BehaviorOverride.Raw> | null;
    prompt?: PromptAgentApiModelWorkflowOverrideOutput.Raw | null;
  }
}
