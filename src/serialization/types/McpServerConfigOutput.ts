import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerConfigOutputRequest,
  mcpServerConfigOutputResponse,
} from '../../api/types/McpServerConfigOutput';
import type { LargeResultHandling } from './LargeResultHandling';
import type { McpApprovalPolicy } from './McpApprovalPolicy';
import type { McpServerConfigOutputAuthConnection } from './McpServerConfigOutputAuthConnection';
import type { McpServerConfigOutputRequestHeadersValue } from './McpServerConfigOutputRequestHeadersValue';
import type { McpServerConfigOutputRequestMetaValue } from './McpServerConfigOutputRequestMetaValue';
import type { McpServerConfigOutputSecretToken } from './McpServerConfigOutputSecretToken';
import type { McpServerConfigOutputUrl } from './McpServerConfigOutputUrl';
import type { McpServerTransport } from './McpServerTransport';
import type { McpToolApprovalHash } from './McpToolApprovalHash';
import type { McpToolConfigOverrideOutput } from './McpToolConfigOverrideOutput';
import type { PreToolSpeechMode } from './PreToolSpeechMode';
import type { ToolCallSoundBehavior } from './ToolCallSoundBehavior';
import type { ToolCallSoundType } from './ToolCallSoundType';
import type { ToolExecutionMode } from './ToolExecutionMode';
import type { ToolInterruptionMode } from './ToolInterruptionMode';

export const McpServerConfigOutput: core.serialization.Schema<
  McpServerConfigOutput.Raw,
  ElevenLabs.McpServerConfigOutput
> = mcpServerConfigOutputResponse;

export declare namespace McpServerConfigOutput {
  export interface Raw {
    approval_policy?: McpApprovalPolicy.Raw | null;
    tool_approval_hashes?: McpToolApprovalHash.Raw[] | null;
    transport?: McpServerTransport.Raw | null;
    url: McpServerConfigOutputUrl.Raw;
    secret_token?: McpServerConfigOutputSecretToken.Raw | null;
    request_headers?: Record<string, McpServerConfigOutputRequestHeadersValue.Raw> | null;
    request_meta?: Record<string, McpServerConfigOutputRequestMetaValue.Raw> | null;
    auth_connection?: McpServerConfigOutputAuthConnection.Raw | null;
    name: string;
    description?: string | null;
    force_pre_tool_speech?: boolean | null;
    pre_tool_speech?: PreToolSpeechMode.Raw | null;
    disable_interruptions?: boolean | null;
    interruption_mode?: ToolInterruptionMode.Raw | null;
    tool_call_sound?: ToolCallSoundType.Raw | null;
    tool_call_sound_behavior?: ToolCallSoundBehavior.Raw | null;
    execution_mode?: ToolExecutionMode.Raw | null;
    large_result_handling?: LargeResultHandling.Raw | null;
    response_timeout_secs?: number | null;
    tool_config_overrides?: McpToolConfigOverrideOutput.Raw[] | null;
    disable_compression?: boolean | null;
  }
}
