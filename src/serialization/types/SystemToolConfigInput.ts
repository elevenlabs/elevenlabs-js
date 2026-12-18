import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  systemToolConfigInputRequest,
  systemToolConfigInputResponse,
} from '../../api/types/SystemToolConfigInput';
import type { DynamicVariableAssignment } from './DynamicVariableAssignment';
import type { LargeResultHandling } from './LargeResultHandling';
import type { PreToolSpeechMode } from './PreToolSpeechMode';
import type { SystemToolConfigInputParams } from './SystemToolConfigInputParams';
import type { SystemToolConfigInputType } from './SystemToolConfigInputType';
import type { ToolCallSoundBehavior } from './ToolCallSoundBehavior';
import type { ToolCallSoundType } from './ToolCallSoundType';
import type { ToolErrorHandlingMode } from './ToolErrorHandlingMode';
import type { ToolInterruptionMode } from './ToolInterruptionMode';

export const SystemToolConfigInput: core.serialization.Schema<
  SystemToolConfigInput.Raw,
  ElevenLabs.SystemToolConfigInput
> = systemToolConfigInputResponse as unknown as core.serialization.Schema<
  SystemToolConfigInput.Raw,
  ElevenLabs.SystemToolConfigInput
>;

export declare namespace SystemToolConfigInput {
  export interface Raw {
    type?: SystemToolConfigInputType.Raw | null;
    name: string;
    description?: string | null;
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
    params: SystemToolConfigInputParams.Raw;
  }
}
