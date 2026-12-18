import * as core from '../../core';
import {
  ApiIntegrationWebhookToolConfigOutputType,
  apiIntegrationWebhookToolConfigOutputType,
} from './ApiIntegrationWebhookToolConfigOutputType';
import { ToolInterruptionMode, toolInterruptionMode } from './ToolInterruptionMode';
import { PreToolSpeechMode, preToolSpeechMode } from './PreToolSpeechMode';
import { DynamicVariableAssignment, dynamicVariableAssignment } from './DynamicVariableAssignment';
import { ToolCallSoundType, toolCallSoundType } from './ToolCallSoundType';
import { ToolCallSoundBehavior, toolCallSoundBehavior } from './ToolCallSoundBehavior';
import { ToolErrorHandlingMode, toolErrorHandlingMode } from './ToolErrorHandlingMode';
import { LargeResultHandling, largeResultHandling } from './LargeResultHandling';
import { DynamicVariablesConfig, dynamicVariablesConfig } from './DynamicVariablesConfig';
import { ToolExecutionMode, toolExecutionMode } from './ToolExecutionMode';
import {
  ApiIntegrationWebhookOverrides,
  apiIntegrationWebhookOverrides,
} from './ApiIntegrationWebhookOverrides';

export interface ApiIntegrationWebhookToolConfigOutput {
  type: 'api_integration_webhook';
  name: string;
  /** Description of when the tool should be used and what it does. */
  description: string;
  /** The maximum time in seconds to wait for the tool call to complete. Must be between 5 and 300 seconds (inclusive). */
  responseTimeoutSecs: number;
  /** DEPRECATED: use `interruption_mode` instead. If true, the user will not be able to interrupt the agent while this tool is running. */
  disableInterruptions: boolean;
  interruptionMode: ToolInterruptionMode;
  /** DEPRECATED: use `pre_tool_speech` instead. If true, the agent will speak before the tool call. */
  forcePreToolSpeech: boolean;
  preToolSpeech: PreToolSpeechMode;
  /** Configuration for extracting values from tool responses and assigning them to dynamic variables */
  assignments: DynamicVariableAssignment[];
  /** Predefined tool call sound type to play during tool execution. If not specified, no tool call sound will be played. */
  toolCallSound?: ToolCallSoundType;
  /** Determines how the tool call sound should be played. */
  toolCallSoundBehavior: ToolCallSoundBehavior;
  /** Controls how tool errors are processed before being shared with the agent. */
  toolErrorHandlingMode: ToolErrorHandlingMode;
  /** How the agent receives a result too large to keep in the conversation. With enabled true, the agent sees a preview of a large result and reads the parts it needs; webhook and API integration tools then accept responses up to 2 MiB when the conversation has read_tool_result. With enabled false, the agent always gets the whole result, and webhook and API integration responses over 256 KiB fail. When omitted or null, a new tool gets enabled true and an update keeps the stored value. A tool returned with null behaves as enabled false. */
  largeResultHandling?: LargeResultHandling;
  dynamicVariables: DynamicVariablesConfig;
  executionMode: ToolExecutionMode;
  /** The version of the API integration tool */
  toolVersion: string;
  apiIntegrationId: string;
  apiIntegrationConnectionId: string;
  /** User overrides applied on top of the base api_schema */
  apiSchemaOverrides?: ApiIntegrationWebhookOverrides;
}
/**
 * zurg schema for the ApiIntegrationWebhookToolConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const apiIntegrationWebhookToolConfigOutput: core.serialization.Schema<
  any,
  ApiIntegrationWebhookToolConfigOutput
> = core.serialization.object({
  name: core.serialization.string(),
  description: core.serialization.string(),
  responseTimeoutSecs: core.serialization.property(
    'response_timeout_secs',
    core.serialization.number(),
  ),
  disableInterruptions: core.serialization.property(
    'disable_interruptions',
    core.serialization.boolean(),
  ),
  interruptionMode: core.serialization.property(
    'interruption_mode',
    core.serialization.lazy(() => toolInterruptionMode),
  ),
  forcePreToolSpeech: core.serialization.property(
    'force_pre_tool_speech',
    core.serialization.boolean(),
  ),
  preToolSpeech: core.serialization.property(
    'pre_tool_speech',
    core.serialization.lazy(() => preToolSpeechMode),
  ),
  assignments: core.serialization.list(core.serialization.lazy(() => dynamicVariableAssignment)),
  toolCallSound: core.serialization.property(
    'tool_call_sound',
    core.serialization.lazy(() => toolCallSoundType).optional(),
  ),
  toolCallSoundBehavior: core.serialization.property(
    'tool_call_sound_behavior',
    core.serialization.lazy(() => toolCallSoundBehavior),
  ),
  toolErrorHandlingMode: core.serialization.property(
    'tool_error_handling_mode',
    core.serialization.lazy(() => toolErrorHandlingMode),
  ),
  largeResultHandling: core.serialization.property(
    'large_result_handling',
    core.serialization.lazy(() => largeResultHandling).optional(),
  ),
  dynamicVariables: core.serialization.property(
    'dynamic_variables',
    core.serialization.lazy(() => dynamicVariablesConfig),
  ),
  executionMode: core.serialization.property(
    'execution_mode',
    core.serialization.lazy(() => toolExecutionMode),
  ),
  toolVersion: core.serialization.property('tool_version', core.serialization.string()),
  apiIntegrationId: core.serialization.property('api_integration_id', core.serialization.string()),
  apiIntegrationConnectionId: core.serialization.property(
    'api_integration_connection_id',
    core.serialization.string(),
  ),
  apiSchemaOverrides: core.serialization.property(
    'api_schema_overrides',
    core.serialization.lazy(() => apiIntegrationWebhookOverrides).optional(),
  ),
}) as unknown as core.serialization.Schema<any, ApiIntegrationWebhookToolConfigOutput>;
export const apiIntegrationWebhookToolConfigOutputResponse = apiIntegrationWebhookToolConfigOutput;
export const apiIntegrationWebhookToolConfigOutputRequest = apiIntegrationWebhookToolConfigOutput;
