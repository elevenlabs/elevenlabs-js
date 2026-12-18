import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentConfigApiModelWorkflowOverrideInputRequest,
  agentConfigApiModelWorkflowOverrideInputResponse,
} from '../../api/types/AgentConfigApiModelWorkflowOverrideInput';
import type { BehaviorOverride } from './BehaviorOverride';
import type { DynamicVariablesConfigWorkflowOverride } from './DynamicVariablesConfigWorkflowOverride';
import type { PromptAgentApiModelWorkflowOverrideInput } from './PromptAgentApiModelWorkflowOverrideInput';

export const AgentConfigApiModelWorkflowOverrideInput: core.serialization.Schema<
  AgentConfigApiModelWorkflowOverrideInput.Raw,
  ElevenLabs.AgentConfigApiModelWorkflowOverrideInput
> = agentConfigApiModelWorkflowOverrideInputResponse;

export declare namespace AgentConfigApiModelWorkflowOverrideInput {
  export interface Raw {
    first_message?: string | null;
    language?: string | null;
    hinglish_mode?: boolean | null;
    dynamic_variables?: DynamicVariablesConfigWorkflowOverride.Raw | null;
    disable_first_message_interruptions?: boolean | null;
    max_conversation_duration_message?: string | null;
    text_behavior_overrides?: Record<string, BehaviorOverride.Raw> | null;
    prompt?: PromptAgentApiModelWorkflowOverrideInput.Raw | null;
  }
}
