import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpServerConfigInputRequest,
  mcpServerConfigInputResponse,
} from '../../api/types/McpServerConfigInput';
import type { LargeResultHandling } from './LargeResultHandling';
import type { McpApprovalPolicy } from './McpApprovalPolicy';
import type { McpServerConfigInputAuthConnection } from './McpServerConfigInputAuthConnection';
import type { McpServerConfigInputRequestHeadersValue } from './McpServerConfigInputRequestHeadersValue';
import type { McpServerConfigInputRequestMetaValue } from './McpServerConfigInputRequestMetaValue';
import type { McpServerConfigInputSecretToken } from './McpServerConfigInputSecretToken';
import type { McpServerConfigInputUrl } from './McpServerConfigInputUrl';
import type { McpServerTransport } from './McpServerTransport';
import type { McpToolApprovalHash } from './McpToolApprovalHash';
import type { McpToolConfigOverrideInput } from './McpToolConfigOverrideInput';
import type { PreToolSpeechMode } from './PreToolSpeechMode';
import type { ToolCallSoundBehavior } from './ToolCallSoundBehavior';
import type { ToolCallSoundType } from './ToolCallSoundType';
import type { ToolExecutionMode } from './ToolExecutionMode';
import type { ToolInterruptionMode } from './ToolInterruptionMode';

export const McpServerConfigInput: core.serialization.Schema<
  McpServerConfigInput.Raw,
  ElevenLabs.McpServerConfigInput
> = mcpServerConfigInputResponse;

export declare namespace McpServerConfigInput {
  export interface Raw {
    approval_policy?: McpApprovalPolicy.Raw | null;
    tool_approval_hashes?: McpToolApprovalHash.Raw[] | null;
    transport?: McpServerTransport.Raw | null;
    url: McpServerConfigInputUrl.Raw;
    secret_token?: McpServerConfigInputSecretToken.Raw | null;
    request_headers?: Record<string, McpServerConfigInputRequestHeadersValue.Raw> | null;
    request_meta?: Record<string, McpServerConfigInputRequestMetaValue.Raw> | null;
    auth_connection?: McpServerConfigInputAuthConnection.Raw | null;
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
    tool_config_overrides?: McpToolConfigOverrideInput.Raw[] | null;
    disable_compression?: boolean | null;
  }
}
