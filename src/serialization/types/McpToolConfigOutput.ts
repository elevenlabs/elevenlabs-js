import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolConfigOutputRequest,
  mcpToolConfigOutputResponse,
} from '../../api/types/McpToolConfigOutput';
import type { DynamicVariableAssignment } from './DynamicVariableAssignment';
import type { IntegrationType } from './IntegrationType';
import type { LargeResultHandling } from './LargeResultHandling';
import type { McpApprovalPolicy } from './McpApprovalPolicy';
import type { McpToolConfigOutputInputOverridesValue } from './McpToolConfigOutputInputOverridesValue';
import type { ObjectJsonSchemaPropertyOutput } from './ObjectJsonSchemaPropertyOutput';
import type { PreToolSpeechMode } from './PreToolSpeechMode';
import type { ToolCallSoundBehavior } from './ToolCallSoundBehavior';
import type { ToolCallSoundType } from './ToolCallSoundType';
import type { ToolErrorHandlingMode } from './ToolErrorHandlingMode';
import type { ToolExecutionMode } from './ToolExecutionMode';
import type { ToolInterruptionMode } from './ToolInterruptionMode';

export const McpToolConfigOutput: core.serialization.Schema<
  McpToolConfigOutput.Raw,
  ElevenLabs.McpToolConfigOutput
> = mcpToolConfigOutputResponse;

export declare namespace McpToolConfigOutput {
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
    integration_type: IntegrationType.Raw;
    parameters?: ObjectJsonSchemaPropertyOutput.Raw | null;
    approval_policy?: McpApprovalPolicy.Raw | null;
    mcp_tool_name: string;
    mcp_tool_description: string;
    mcp_server_id: string;
    mcp_server_name: string;
    mcp_input_schema?: Record<string, unknown> | null;
    execution_mode?: ToolExecutionMode.Raw | null;
    input_overrides?: Record<string, McpToolConfigOutputInputOverridesValue.Raw> | null;
  }
}
