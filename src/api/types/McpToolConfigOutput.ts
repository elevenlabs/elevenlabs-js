import * as core from '../../core';
import { ToolInterruptionMode, toolInterruptionMode } from './ToolInterruptionMode';
import { PreToolSpeechMode, preToolSpeechMode } from './PreToolSpeechMode';
import { DynamicVariableAssignment, dynamicVariableAssignment } from './DynamicVariableAssignment';
import { ToolCallSoundType, toolCallSoundType } from './ToolCallSoundType';
import { ToolCallSoundBehavior, toolCallSoundBehavior } from './ToolCallSoundBehavior';
import { ToolErrorHandlingMode, toolErrorHandlingMode } from './ToolErrorHandlingMode';
import { LargeResultHandling, largeResultHandling } from './LargeResultHandling';
import { IntegrationType, integrationType } from './IntegrationType';
import {
  ObjectJsonSchemaPropertyOutput,
  objectJsonSchemaPropertyOutput,
} from './ObjectJsonSchemaPropertyOutput';
import { McpApprovalPolicy, mcpApprovalPolicy } from './McpApprovalPolicy';
import { ToolExecutionMode, toolExecutionMode } from './ToolExecutionMode';
import {
  McpToolConfigOutputInputOverridesValue,
  mcpToolConfigOutputInputOverridesValue,
} from './McpToolConfigOutputInputOverridesValue';

/**
 * An MCP tool configuration that can be used to call MCP servers
 */
export interface McpToolConfigOutput {
  name: string;
  /** Description of when the tool should be used and what it does. */
  description: string;
  /** The maximum time in seconds to wait for the MCP tool call to complete. Must be between 5 and 300 seconds (inclusive). */
  responseTimeoutSecs?: number;
  /** DEPRECATED: use `interruption_mode` instead. If true, the user will not be able to interrupt the agent while this tool is running. */
  disableInterruptions?: boolean;
  interruptionMode?: ToolInterruptionMode;
  /** DEPRECATED: use `pre_tool_speech` instead. If true, the agent will speak before the tool call. */
  forcePreToolSpeech?: boolean;
  preToolSpeech?: PreToolSpeechMode;
  /** Configuration for extracting values from tool responses and assigning them to dynamic variables */
  assignments?: DynamicVariableAssignment[];
  /** Predefined tool call sound type to play during tool execution. If not specified, no tool call sound will be played. */
  toolCallSound?: ToolCallSoundType;
  /** Determines how the tool call sound should be played. */
  toolCallSoundBehavior?: ToolCallSoundBehavior;
  /** Controls how tool errors are processed before being shared with the agent. */
  toolErrorHandlingMode?: ToolErrorHandlingMode;
  /** How the agent receives a result too large to keep in the conversation. With enabled true, the agent sees a preview of a large result and reads the parts it needs; webhook and API integration tools then accept responses up to 2 MiB when the conversation has read_tool_result. With enabled false, the agent always gets the whole result, and webhook and API integration responses over 256 KiB fail. When omitted or null, a new tool gets enabled true and an update keeps the stored value. A tool returned with null behaves as enabled false. */
  largeResultHandling?: LargeResultHandling;
  integrationType: IntegrationType;
  /** Schema for any parameters the LLM needs to provide to the MCP tool. */
  parameters?: ObjectJsonSchemaPropertyOutput;
  /** Defines the MCP server-level approval policy for tool execution. */
  approvalPolicy?: McpApprovalPolicy;
  /** The name of the MCP tool to call */
  mcpToolName: string;
  /** The description of the MCP tool to call */
  mcpToolDescription: string;
  /** The id of the MCP server to call */
  mcpServerId: string;
  /** The name of the MCP server to call */
  mcpServerName: string;
  /** Original inputSchema dict for consistent hashing */
  mcpInputSchema?: Record<string, unknown>;
  executionMode?: ToolExecutionMode;
  /** Input parameter overrides for this tool */
  inputOverrides?: Record<string, McpToolConfigOutputInputOverridesValue>;
}
/**
 * zurg schema for the McpToolConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpToolConfigOutput: core.serialization.Schema<any, McpToolConfigOutput> =
  core.serialization.object({
    name: core.serialization.string(),
    description: core.serialization.string(),
    responseTimeoutSecs: core.serialization.property(
      'response_timeout_secs',
      core.serialization.number().optional(),
    ),
    disableInterruptions: core.serialization.property(
      'disable_interruptions',
      core.serialization.boolean().optional(),
    ),
    interruptionMode: core.serialization.property(
      'interruption_mode',
      core.serialization.lazy(() => toolInterruptionMode).optional(),
    ),
    forcePreToolSpeech: core.serialization.property(
      'force_pre_tool_speech',
      core.serialization.boolean().optional(),
    ),
    preToolSpeech: core.serialization.property(
      'pre_tool_speech',
      core.serialization.lazy(() => preToolSpeechMode).optional(),
    ),
    assignments: core.serialization
      .list(core.serialization.lazy(() => dynamicVariableAssignment))
      .optional(),
    toolCallSound: core.serialization.property(
      'tool_call_sound',
      core.serialization.lazy(() => toolCallSoundType).optional(),
    ),
    toolCallSoundBehavior: core.serialization.property(
      'tool_call_sound_behavior',
      core.serialization.lazy(() => toolCallSoundBehavior).optional(),
    ),
    toolErrorHandlingMode: core.serialization.property(
      'tool_error_handling_mode',
      core.serialization.lazy(() => toolErrorHandlingMode).optional(),
    ),
    largeResultHandling: core.serialization.property(
      'large_result_handling',
      core.serialization.lazy(() => largeResultHandling).optional(),
    ),
    integrationType: core.serialization.property(
      'integration_type',
      core.serialization.lazy(() => integrationType),
    ),
    parameters: core.serialization.lazy(() => objectJsonSchemaPropertyOutput).optional(),
    approvalPolicy: core.serialization.property(
      'approval_policy',
      core.serialization.lazy(() => mcpApprovalPolicy).optional(),
    ),
    mcpToolName: core.serialization.property('mcp_tool_name', core.serialization.string()),
    mcpToolDescription: core.serialization.property(
      'mcp_tool_description',
      core.serialization.string(),
    ),
    mcpServerId: core.serialization.property('mcp_server_id', core.serialization.string()),
    mcpServerName: core.serialization.property('mcp_server_name', core.serialization.string()),
    mcpInputSchema: core.serialization.property(
      'mcp_input_schema',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
    executionMode: core.serialization.property(
      'execution_mode',
      core.serialization.lazy(() => toolExecutionMode).optional(),
    ),
    inputOverrides: core.serialization.property(
      'input_overrides',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => mcpToolConfigOutputInputOverridesValue),
        )
        .optional(),
    ),
  });
export const mcpToolConfigOutputResponse = mcpToolConfigOutput;
export const mcpToolConfigOutputRequest = mcpToolConfigOutput;
