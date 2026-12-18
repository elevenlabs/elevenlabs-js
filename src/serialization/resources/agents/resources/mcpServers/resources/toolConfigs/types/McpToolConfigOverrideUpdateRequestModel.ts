import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  mcpToolConfigOverrideUpdateRequestModelRequest,
  mcpToolConfigOverrideUpdateRequestModelResponse,
} from '../../../../../../../../api/resources/agents/resources/mcpServers/resources/toolConfigs/types/McpToolConfigOverrideUpdateRequestModel';
import type { DynamicVariableAssignment } from '../../../../../../../types/DynamicVariableAssignment';
import type { LargeResultHandling } from '../../../../../../../types/LargeResultHandling';
import type { PreToolSpeechMode } from '../../../../../../../types/PreToolSpeechMode';
import type { ToolCallSoundBehavior } from '../../../../../../../types/ToolCallSoundBehavior';
import type { ToolExecutionMode } from '../../../../../../../types/ToolExecutionMode';
import type { ToolInterruptionMode } from '../../../../../../../types/ToolInterruptionMode';
import type { ToolResponseMockConfigInput } from '../../../../../../../types/ToolResponseMockConfigInput';
import type { McpToolConfigOverrideUpdateRequestModelInputOverridesValue } from './McpToolConfigOverrideUpdateRequestModelInputOverridesValue';
import type { McpToolConfigOverrideUpdateRequestModelToolCallSound } from './McpToolConfigOverrideUpdateRequestModelToolCallSound';

export const McpToolConfigOverrideUpdateRequestModel: core.serialization.Schema<
  McpToolConfigOverrideUpdateRequestModel.Raw,
  ElevenLabs.agents.mcpServers.toolConfigs.McpToolConfigOverrideUpdateRequestModel
> = mcpToolConfigOverrideUpdateRequestModelResponse as unknown as core.serialization.Schema<
  McpToolConfigOverrideUpdateRequestModel.Raw,
  ElevenLabs.agents.mcpServers.toolConfigs.McpToolConfigOverrideUpdateRequestModel
>;

export declare namespace McpToolConfigOverrideUpdateRequestModel {
  export interface Raw {
    force_pre_tool_speech?: boolean | null;
    pre_tool_speech?: PreToolSpeechMode.Raw | null;
    disable_interruptions?: boolean | null;
    interruption_mode?: ToolInterruptionMode.Raw | null;
    tool_call_sound?: McpToolConfigOverrideUpdateRequestModelToolCallSound.Raw | null;
    tool_call_sound_behavior?: ToolCallSoundBehavior.Raw | null;
    execution_mode?: ToolExecutionMode.Raw | null;
    large_result_handling?: LargeResultHandling.Raw | null;
    response_timeout_secs?: number | null;
    assignments?: DynamicVariableAssignment.Raw[] | null;
    input_overrides?: Record<
      string,
      McpToolConfigOverrideUpdateRequestModelInputOverridesValue.Raw
    > | null;
    response_mocks?: ToolResponseMockConfigInput.Raw[] | null;
  }
}
