import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolConfigOverrideInputRequest,
  mcpToolConfigOverrideInputResponse,
} from '../../api/types/McpToolConfigOverrideInput';
import type { DynamicVariableAssignment } from './DynamicVariableAssignment';
import type { LargeResultHandling } from './LargeResultHandling';
import type { McpToolConfigOverrideInputInputOverridesValue } from './McpToolConfigOverrideInputInputOverridesValue';
import type { McpToolConfigOverrideInputToolCallSound } from './McpToolConfigOverrideInputToolCallSound';
import type { PreToolSpeechMode } from './PreToolSpeechMode';
import type { ToolCallSoundBehavior } from './ToolCallSoundBehavior';
import type { ToolExecutionMode } from './ToolExecutionMode';
import type { ToolInterruptionMode } from './ToolInterruptionMode';
import type { ToolResponseMockConfigInput } from './ToolResponseMockConfigInput';

export const McpToolConfigOverrideInput: core.serialization.Schema<
  McpToolConfigOverrideInput.Raw,
  ElevenLabs.McpToolConfigOverrideInput
> = mcpToolConfigOverrideInputResponse;

export declare namespace McpToolConfigOverrideInput {
  export interface Raw {
    tool_name: string;
    force_pre_tool_speech?: boolean | null;
    pre_tool_speech?: PreToolSpeechMode.Raw | null;
    disable_interruptions?: boolean | null;
    interruption_mode?: ToolInterruptionMode.Raw | null;
    tool_call_sound?: McpToolConfigOverrideInputToolCallSound.Raw | null;
    tool_call_sound_behavior?: ToolCallSoundBehavior.Raw | null;
    execution_mode?: ToolExecutionMode.Raw | null;
    large_result_handling?: LargeResultHandling.Raw | null;
    response_timeout_secs?: number | null;
    assignments?: DynamicVariableAssignment.Raw[] | null;
    input_overrides?: Record<string, McpToolConfigOverrideInputInputOverridesValue.Raw> | null;
    response_mocks?: ToolResponseMockConfigInput.Raw[] | null;
  }
}
