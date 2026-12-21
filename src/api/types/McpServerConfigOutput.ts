import * as core from '../../core';
import { McpApprovalPolicy, mcpApprovalPolicy } from './McpApprovalPolicy';
import { McpToolApprovalHash, mcpToolApprovalHash } from './McpToolApprovalHash';
import { McpServerTransport, mcpServerTransport } from './McpServerTransport';
import { McpServerConfigOutputUrl, mcpServerConfigOutputUrl } from './McpServerConfigOutputUrl';
import {
  McpServerConfigOutputSecretToken,
  mcpServerConfigOutputSecretToken,
} from './McpServerConfigOutputSecretToken';
import {
  McpServerConfigOutputAuthConnection,
  mcpServerConfigOutputAuthConnection,
} from './McpServerConfigOutputAuthConnection';
import { PreToolSpeechMode, preToolSpeechMode } from './PreToolSpeechMode';
import { ToolInterruptionMode, toolInterruptionMode } from './ToolInterruptionMode';
import { ToolCallSoundType, toolCallSoundType } from './ToolCallSoundType';
import { ToolCallSoundBehavior, toolCallSoundBehavior } from './ToolCallSoundBehavior';
import { ToolExecutionMode, toolExecutionMode } from './ToolExecutionMode';
import { LargeResultHandling, largeResultHandling } from './LargeResultHandling';
import {
  McpToolConfigOverrideOutput,
  mcpToolConfigOverrideOutput,
} from './McpToolConfigOverrideOutput';
import {
  McpServerConfigOutputRequestHeadersValue,
  mcpServerConfigOutputRequestHeadersValue,
} from './McpServerConfigOutputRequestHeadersValue';
import {
  McpServerConfigOutputRequestMetaValue,
  mcpServerConfigOutputRequestMetaValue,
} from './McpServerConfigOutputRequestMetaValue';

export interface McpServerConfigOutput {
  /** Defines the MCP server-level approval policy for tool execution. */
  approvalPolicy?: McpApprovalPolicy;
  /** List of tool approval hashes for per-tool approval when approval_policy is REQUIRE_APPROVAL_PER_TOOL */
  toolApprovalHashes?: McpToolApprovalHash[];
  /** Supported MCP server transport types. */
  transport?: McpServerTransport;
  /** The URL of the MCP server, if this contains a secret please store as a workspace secret, otherwise store as a plain string. Must use https */
  url: McpServerConfigOutputUrl;
  /** The secret token (Authorization header) stored as a workspace secret or in-place secret */
  secretToken?: McpServerConfigOutputSecretToken;
  /** The headers included in the request */
  requestHeaders?: Record<string, McpServerConfigOutputRequestHeadersValue>;
  /** Entries sent in the MCP `_meta` field of tools/call requests. Values may be JSON scalars, or references to a workspace secret, dynamic variable, or environment variable resolved per call. */
  requestMeta?: Record<string, McpServerConfigOutputRequestMetaValue>;
  /** Optional auth connection to use for authentication with this MCP server */
  authConnection?: McpServerConfigOutputAuthConnection;
  name: string;
  description?: string;
  /** DEPRECATED: use `pre_tool_speech` instead. If true, all tools from this MCP server will require pre-tool execution speech. */
  forcePreToolSpeech?: boolean;
  preToolSpeech?: PreToolSpeechMode;
  /** DEPRECATED: use `interruption_mode` instead. If true, the user will not be able to interrupt the agent while any tool from this MCP server is running. */
  disableInterruptions?: boolean;
  interruptionMode?: ToolInterruptionMode;
  /** Predefined tool call sound type to play during tool execution for all tools from this MCP server */
  toolCallSound?: ToolCallSoundType;
  /** Determines how the tool call sound should be played. */
  toolCallSoundBehavior?: ToolCallSoundBehavior;
  executionMode?: ToolExecutionMode;
  /** How the agent receives a result too large to keep in the conversation. With enabled true, the agent sees a preview and reads the parts it needs; with enabled false, it always gets the whole result. A new server that leaves this out gets enabled true. Applies to every tool from this MCP server unless overridden per tool. */
  largeResultHandling?: LargeResultHandling;
  /** The maximum time in seconds to wait for each MCP tool call to complete. Must be between 5 and 300 seconds (inclusive). */
  responseTimeoutSecs?: number;
  /** List of per-tool configuration overrides that override the server-level defaults for specific tools */
  toolConfigOverrides?: McpToolConfigOverrideOutput[];
  /** Whether to disable HTTP compression for this MCP server. Enable this if the server does not support compressed responses. */
  disableCompression?: boolean;
}
/**
 * zurg schema for the McpServerConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpServerConfigOutput: core.serialization.Schema<any, McpServerConfigOutput> =
  core.serialization.object({
    approvalPolicy: core.serialization.property(
      'approval_policy',
      core.serialization.lazy(() => mcpApprovalPolicy).optional(),
    ),
    toolApprovalHashes: core.serialization.property(
      'tool_approval_hashes',
      core.serialization.list(core.serialization.lazy(() => mcpToolApprovalHash)).optional(),
    ),
    transport: core.serialization.lazy(() => mcpServerTransport).optional(),
    url: core.serialization.lazy(() => mcpServerConfigOutputUrl),
    secretToken: core.serialization.property(
      'secret_token',
      core.serialization.lazy(() => mcpServerConfigOutputSecretToken).optional(),
    ),
    requestHeaders: core.serialization.property(
      'request_headers',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => mcpServerConfigOutputRequestHeadersValue),
        )
        .optional(),
    ),
    requestMeta: core.serialization.property(
      'request_meta',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => mcpServerConfigOutputRequestMetaValue),
        )
        .optional(),
    ),
    authConnection: core.serialization.property(
      'auth_connection',
      core.serialization.lazy(() => mcpServerConfigOutputAuthConnection).optional(),
    ),
    name: core.serialization.string(),
    description: core.serialization.string().optional(),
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
    toolConfigOverrides: core.serialization.property(
      'tool_config_overrides',
      core.serialization
        .list(core.serialization.lazy(() => mcpToolConfigOverrideOutput))
        .optional(),
    ),
    disableCompression: core.serialization.property(
      'disable_compression',
      core.serialization.boolean().optional(),
    ),
  });
export const mcpServerConfigOutputResponse = mcpServerConfigOutput;
export const mcpServerConfigOutputRequest = mcpServerConfigOutput;
