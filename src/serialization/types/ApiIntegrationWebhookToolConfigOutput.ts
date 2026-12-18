import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  apiIntegrationWebhookToolConfigOutputRequest,
  apiIntegrationWebhookToolConfigOutputResponse,
} from '../../api/types/ApiIntegrationWebhookToolConfigOutput';
import type { ApiIntegrationWebhookOverrides } from './ApiIntegrationWebhookOverrides';
import type { ApiIntegrationWebhookToolConfigOutputType } from './ApiIntegrationWebhookToolConfigOutputType';
import type { DynamicVariableAssignment } from './DynamicVariableAssignment';
import type { DynamicVariablesConfig } from './DynamicVariablesConfig';
import type { LargeResultHandling } from './LargeResultHandling';
import type { PreToolSpeechMode } from './PreToolSpeechMode';
import type { ToolCallSoundBehavior } from './ToolCallSoundBehavior';
import type { ToolCallSoundType } from './ToolCallSoundType';
import type { ToolErrorHandlingMode } from './ToolErrorHandlingMode';
import type { ToolExecutionMode } from './ToolExecutionMode';
import type { ToolInterruptionMode } from './ToolInterruptionMode';

export const ApiIntegrationWebhookToolConfigOutput: core.serialization.Schema<
  ApiIntegrationWebhookToolConfigOutput.Raw,
  ElevenLabs.ApiIntegrationWebhookToolConfigOutput
> = apiIntegrationWebhookToolConfigOutputResponse as unknown as core.serialization.Schema<
  ApiIntegrationWebhookToolConfigOutput.Raw,
  ElevenLabs.ApiIntegrationWebhookToolConfigOutput
>;

export declare namespace ApiIntegrationWebhookToolConfigOutput {
  export interface Raw {
    type: ApiIntegrationWebhookToolConfigOutputType.Raw;
    name: string;
    description: string;
    response_timeout_secs: number;
    disable_interruptions: boolean;
    interruption_mode: ToolInterruptionMode.Raw;
    force_pre_tool_speech: boolean;
    pre_tool_speech: PreToolSpeechMode.Raw;
    assignments: DynamicVariableAssignment.Raw[];
    tool_call_sound: ToolCallSoundType.Raw | null;
    tool_call_sound_behavior: ToolCallSoundBehavior.Raw;
    tool_error_handling_mode: ToolErrorHandlingMode.Raw;
    large_result_handling: LargeResultHandling.Raw | null;
    dynamic_variables: DynamicVariablesConfig.Raw;
    execution_mode: ToolExecutionMode.Raw;
    tool_version: string;
    api_integration_id: string;
    api_integration_connection_id: string;
    api_schema_overrides: ApiIntegrationWebhookOverrides.Raw | null;
  }
}
