import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolConfigOverrideOutputRequest,
  mcpToolConfigOverrideOutputResponse,
} from '../../api/types/McpToolConfigOverrideOutput';
import type { DynamicVariableAssignment } from './DynamicVariableAssignment';
import type { LargeResultHandling } from './LargeResultHandling';
import type { McpToolConfigOverrideOutputInputOverridesValue } from './McpToolConfigOverrideOutputInputOverridesValue';
import type { McpToolConfigOverrideOutputToolCallSound } from './McpToolConfigOverrideOutputToolCallSound';
import type { PreToolSpeechMode } from './PreToolSpeechMode';
import type { ToolCallSoundBehavior } from './ToolCallSoundBehavior';
import type { ToolExecutionMode } from './ToolExecutionMode';
import type { ToolInterruptionMode } from './ToolInterruptionMode';
import type { ToolResponseMockConfigOutput } from './ToolResponseMockConfigOutput';

export const McpToolConfigOverrideOutput: core.serialization.Schema<
  McpToolConfigOverrideOutput.Raw,
  ElevenLabs.McpToolConfigOverrideOutput
> = mcpToolConfigOverrideOutputResponse;

export declare namespace McpToolConfigOverrideOutput {
  export interface Raw {
    tool_name: string;
    force_pre_tool_speech?: boolean | null;
    pre_tool_speech?: PreToolSpeechMode.Raw | null;
    disable_interruptions?: boolean | null;
    interruption_mode?: ToolInterruptionMode.Raw | null;
    tool_call_sound?: McpToolConfigOverrideOutputToolCallSound.Raw | null;
    tool_call_sound_behavior?: ToolCallSoundBehavior.Raw | null;
    execution_mode?: ToolExecutionMode.Raw | null;
    large_result_handling?: LargeResultHandling.Raw | null;
    response_timeout_secs?: number | null;
    assignments?: DynamicVariableAssignment.Raw[] | null;
    input_overrides?: Record<string, McpToolConfigOverrideOutputInputOverridesValue.Raw> | null;
    response_mocks?: ToolResponseMockConfigOutput.Raw[] | null;
  }
}
