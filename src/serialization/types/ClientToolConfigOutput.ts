import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  clientToolConfigOutputRequest,
  clientToolConfigOutputResponse,
} from '../../api/types/ClientToolConfigOutput';
import type { DynamicVariableAssignment } from './DynamicVariableAssignment';
import type { DynamicVariablesConfig } from './DynamicVariablesConfig';
import type { LargeResultHandling } from './LargeResultHandling';
import type { ObjectJsonSchemaPropertyOutput } from './ObjectJsonSchemaPropertyOutput';
import type { PreToolSpeechMode } from './PreToolSpeechMode';
import type { ToolCallSoundBehavior } from './ToolCallSoundBehavior';
import type { ToolCallSoundType } from './ToolCallSoundType';
import type { ToolErrorHandlingMode } from './ToolErrorHandlingMode';
import type { ToolExecutionMode } from './ToolExecutionMode';
import type { ToolInterruptionMode } from './ToolInterruptionMode';

export const ClientToolConfigOutput: core.serialization.Schema<
  ClientToolConfigOutput.Raw,
  ElevenLabs.ClientToolConfigOutput
> = clientToolConfigOutputResponse;

export declare namespace ClientToolConfigOutput {
  export interface Raw {
    name: string;
    description: string;
    response_timeout_secs?: number | null;
    disable_interruptions?: boolean | null;
    interruption_mode?: ToolInterruptionMode.Raw | null;
    force_pre_tool_speech?: boolean | null;
    pre_tool_speech?: PreToolSpeechMode.Raw | null;
    assignments?: DynamicVariableAssignment.Raw[] | null;
    tool_call_sound?: ToolCallSoundType.Raw | null;
    tool_call_sound_behavior?: ToolCallSoundBehavior.Raw | null;
    tool_error_handling_mode?: ToolErrorHandlingMode.Raw | null;
    large_result_handling?: LargeResultHandling.Raw | null;
    parameters?: ObjectJsonSchemaPropertyOutput.Raw | null;
    expects_response?: boolean | null;
    dynamic_variables?: DynamicVariablesConfig.Raw | null;
    execution_mode?: ToolExecutionMode.Raw | null;
  }
}
