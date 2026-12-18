import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  mcpToolConfigOverrideCreateRequestModelRequest,
  mcpToolConfigOverrideCreateRequestModelResponse,
} from '../../../../../../../../api/resources/agents/resources/mcpServers/resources/toolConfigs/types/McpToolConfigOverrideCreateRequestModel';
import type { DynamicVariableAssignment } from '../../../../../../../types/DynamicVariableAssignment';
import type { LargeResultHandling } from '../../../../../../../types/LargeResultHandling';
import type { PreToolSpeechMode } from '../../../../../../../types/PreToolSpeechMode';
import type { ToolCallSoundBehavior } from '../../../../../../../types/ToolCallSoundBehavior';
import type { ToolExecutionMode } from '../../../../../../../types/ToolExecutionMode';
import type { ToolInterruptionMode } from '../../../../../../../types/ToolInterruptionMode';
import type { ToolResponseMockConfigInput } from '../../../../../../../types/ToolResponseMockConfigInput';
import type { McpToolConfigOverrideCreateRequestModelInputOverridesValue } from './McpToolConfigOverrideCreateRequestModelInputOverridesValue';
import type { McpToolConfigOverrideCreateRequestModelToolCallSound } from './McpToolConfigOverrideCreateRequestModelToolCallSound';

export const McpToolConfigOverrideCreateRequestModel: core.serialization.Schema<
  McpToolConfigOverrideCreateRequestModel.Raw,
  ElevenLabs.agents.mcpServers.toolConfigs.McpToolConfigOverrideCreateRequestModel
> = mcpToolConfigOverrideCreateRequestModelResponse as unknown as core.serialization.Schema<
  McpToolConfigOverrideCreateRequestModel.Raw,
  ElevenLabs.agents.mcpServers.toolConfigs.McpToolConfigOverrideCreateRequestModel
>;

export declare namespace McpToolConfigOverrideCreateRequestModel {
  export interface Raw {
    force_pre_tool_speech?: boolean | null;
    pre_tool_speech?: PreToolSpeechMode.Raw | null;
    disable_interruptions?: boolean | null;
    interruption_mode?: ToolInterruptionMode.Raw | null;
    tool_call_sound?: McpToolConfigOverrideCreateRequestModelToolCallSound.Raw | null;
    tool_call_sound_behavior?: ToolCallSoundBehavior.Raw | null;
    execution_mode?: ToolExecutionMode.Raw | null;
    large_result_handling?: LargeResultHandling.Raw | null;
    response_timeout_secs?: number | null;
    assignments?: DynamicVariableAssignment.Raw[] | null;
    input_overrides?: Record<
      string,
      McpToolConfigOverrideCreateRequestModelInputOverridesValue.Raw
    > | null;
    response_mocks?: ToolResponseMockConfigInput.Raw[] | null;
    tool_name: string;
  }
}
