import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  mcpServerConfigUpdateRequestModelRequest,
  mcpServerConfigUpdateRequestModelResponse,
} from '../../../../../../api/resources/agents/resources/mcpServers/types/McpServerConfigUpdateRequestModel';
import type { ConvAiSecretLocator } from '../../../../../types/ConvAiSecretLocator';
import type { LargeResultHandling } from '../../../../../types/LargeResultHandling';
import type { McpApprovalPolicy } from '../../../../../types/McpApprovalPolicy';
import type { PreToolSpeechMode } from '../../../../../types/PreToolSpeechMode';
import type { ToolCallSoundBehavior } from '../../../../../types/ToolCallSoundBehavior';
import type { ToolCallSoundType } from '../../../../../types/ToolCallSoundType';
import type { ToolExecutionMode } from '../../../../../types/ToolExecutionMode';
import type { ToolInterruptionMode } from '../../../../../types/ToolInterruptionMode';
import type { McpServerConfigUpdateRequestModelAuthConnection } from './McpServerConfigUpdateRequestModelAuthConnection';
import type { McpServerConfigUpdateRequestModelRequestHeadersValue } from './McpServerConfigUpdateRequestModelRequestHeadersValue';
import type { McpServerConfigUpdateRequestModelRequestMetaValue } from './McpServerConfigUpdateRequestModelRequestMetaValue';

export const McpServerConfigUpdateRequestModel: core.serialization.Schema<
  McpServerConfigUpdateRequestModel.Raw,
  ElevenLabs.agents.mcpServers.McpServerConfigUpdateRequestModel
> = mcpServerConfigUpdateRequestModelResponse;

export declare namespace McpServerConfigUpdateRequestModel {
  export interface Raw {
    approval_policy?: McpApprovalPolicy.Raw | null;
    force_pre_tool_speech?: boolean | null;
    pre_tool_speech?: PreToolSpeechMode.Raw | null;
    disable_interruptions?: boolean | null;
    interruption_mode?: ToolInterruptionMode.Raw | null;
    tool_call_sound?: ToolCallSoundType.Raw | null;
    tool_call_sound_behavior?: ToolCallSoundBehavior.Raw | null;
    execution_mode?: ToolExecutionMode.Raw | null;
    large_result_handling?: LargeResultHandling.Raw | null;
    response_timeout_secs?: number | null;
    request_headers?: Record<
      string,
      McpServerConfigUpdateRequestModelRequestHeadersValue.Raw
    > | null;
    request_meta?: Record<string, McpServerConfigUpdateRequestModelRequestMetaValue.Raw> | null;
    disable_compression?: boolean | null;
    secret_token?: ConvAiSecretLocator.Raw | null;
    auth_connection?: McpServerConfigUpdateRequestModelAuthConnection.Raw | null;
  }
}
