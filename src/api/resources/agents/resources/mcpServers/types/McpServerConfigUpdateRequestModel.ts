import * as core from '../../../../../../core';
import { McpApprovalPolicy, mcpApprovalPolicy } from '../../../../../types/McpApprovalPolicy';
import { PreToolSpeechMode, preToolSpeechMode } from '../../../../../types/PreToolSpeechMode';
import {
  ToolInterruptionMode,
  toolInterruptionMode,
} from '../../../../../types/ToolInterruptionMode';
import { ToolCallSoundType, toolCallSoundType } from '../../../../../types/ToolCallSoundType';
import {
  ToolCallSoundBehavior,
  toolCallSoundBehavior,
} from '../../../../../types/ToolCallSoundBehavior';
import { ToolExecutionMode, toolExecutionMode } from '../../../../../types/ToolExecutionMode';
import { LargeResultHandling, largeResultHandling } from '../../../../../types/LargeResultHandling';
import { ConvAiSecretLocator, convAiSecretLocator } from '../../../../../types/ConvAiSecretLocator';
import {
  McpServerConfigUpdateRequestModelAuthConnection,
  mcpServerConfigUpdateRequestModelAuthConnection,
} from './McpServerConfigUpdateRequestModelAuthConnection';
import {
  McpServerConfigUpdateRequestModelRequestHeadersValue,
  mcpServerConfigUpdateRequestModelRequestHeadersValue,
} from './McpServerConfigUpdateRequestModelRequestHeadersValue';
import {
  McpServerConfigUpdateRequestModelRequestMetaValue,
  mcpServerConfigUpdateRequestModelRequestMetaValue,
} from './McpServerConfigUpdateRequestModelRequestMetaValue';

/**
 * Unified request model for updating MCP Server configuration.
 */
export interface McpServerConfigUpdateRequestModel {
  /** The approval mode to set for the MCP server */
  approvalPolicy?: McpApprovalPolicy;
  /** DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool. */
  forcePreToolSpeech?: boolean;
  /** If set, overrides the server's pre_tool_speech setting for this tool. */
  preToolSpeech?: PreToolSpeechMode;
  /** DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool. */
  disableInterruptions?: boolean;
  /** If set, overrides the server's interruption_mode setting for this tool. */
  interruptionMode?: ToolInterruptionMode;
  /** Predefined tool call sound type to play during tool execution for all tools from this MCP server */
  toolCallSound?: ToolCallSoundType;
  /** Determines when the tool call sound should play for all tools from this MCP server */
  toolCallSoundBehavior?: ToolCallSoundBehavior;
  /** If set, overrides the server's execution_mode setting for this tool */
  executionMode?: ToolExecutionMode;
  /** If set, changes how the agent receives large results from the tools of this MCP server. */
  largeResultHandling?: LargeResultHandling;
  /** The maximum time in seconds to wait for each MCP tool call to complete. */
  responseTimeoutSecs?: number;
  /** The headers to include in requests to the MCP server */
  requestHeaders?: Record<string, McpServerConfigUpdateRequestModelRequestHeadersValue>;
  /** Entries sent in the MCP `_meta` field of tools/call requests. Values may be JSON scalars, or references to a workspace secret, dynamic variable, or environment variable resolved per call. */
  requestMeta?: Record<string, McpServerConfigUpdateRequestModelRequestMetaValue>;
  /** Whether to disable HTTP compression for this MCP server */
  disableCompression?: boolean;
  /** Optional secret token for authentication with this MCP server */
  secretToken?: ConvAiSecretLocator;
  /** Optional auth connection to use for authentication with this MCP server */
  authConnection?: McpServerConfigUpdateRequestModelAuthConnection;
}
/**
 * zurg schema for the McpServerConfigUpdateRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpServerConfigUpdateRequestModel: core.serialization.Schema<
  any,
  McpServerConfigUpdateRequestModel
> = core.serialization.object({
  approvalPolicy: core.serialization.property(
    'approval_policy',
    core.serialization.lazy(() => mcpApprovalPolicy).optional(),
  ),
  forcePreToolSpeech: core.serialization.property(
    'force_pre_tool_speech',
    core.serialization.boolean().optional(),
  ),
  preToolSpeech: core.serialization.property(
    'pre_tool_speech',
    core.serialization.lazy(() => preToolSpeechMode).optional(),
  ),
  disableInterruptions: core.serialization.property(
    'disable_interruptions',
    core.serialization.boolean().optional(),
  ),
  interruptionMode: core.serialization.property(
    'interruption_mode',
    core.serialization.lazy(() => toolInterruptionMode).optional(),
  ),
  toolCallSound: core.serialization.property(
    'tool_call_sound',
    core.serialization.lazy(() => toolCallSoundType).optional(),
  ),
  toolCallSoundBehavior: core.serialization.property(
    'tool_call_sound_behavior',
    core.serialization.lazy(() => toolCallSoundBehavior).optional(),
  ),
  executionMode: core.serialization.property(
    'execution_mode',
    core.serialization.lazy(() => toolExecutionMode).optional(),
  ),
  largeResultHandling: core.serialization.property(
    'large_result_handling',
    core.serialization.lazy(() => largeResultHandling).optional(),
  ),
  responseTimeoutSecs: core.serialization.property(
    'response_timeout_secs',
    core.serialization.number().optional(),
  ),
  requestHeaders: core.serialization.property(
    'request_headers',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => mcpServerConfigUpdateRequestModelRequestHeadersValue),
      )
      .optional(),
  ),
  requestMeta: core.serialization.property(
    'request_meta',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => mcpServerConfigUpdateRequestModelRequestMetaValue),
      )
      .optional(),
  ),
  disableCompression: core.serialization.property(
    'disable_compression',
    core.serialization.boolean().optional(),
  ),
  secretToken: core.serialization.property(
    'secret_token',
    core.serialization.lazy(() => convAiSecretLocator).optional(),
  ),
  authConnection: core.serialization.property(
    'auth_connection',
    core.serialization.lazy(() => mcpServerConfigUpdateRequestModelAuthConnection).optional(),
  ),
});
export const mcpServerConfigUpdateRequestModelResponse = mcpServerConfigUpdateRequestModel;
export const mcpServerConfigUpdateRequestModelRequest = mcpServerConfigUpdateRequestModel;
