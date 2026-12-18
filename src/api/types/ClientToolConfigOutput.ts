import * as core from '../../core';
import { ToolInterruptionMode, toolInterruptionMode } from './ToolInterruptionMode';
import { PreToolSpeechMode, preToolSpeechMode } from './PreToolSpeechMode';
import { DynamicVariableAssignment, dynamicVariableAssignment } from './DynamicVariableAssignment';
import { ToolCallSoundType, toolCallSoundType } from './ToolCallSoundType';
import { ToolCallSoundBehavior, toolCallSoundBehavior } from './ToolCallSoundBehavior';
import { ToolErrorHandlingMode, toolErrorHandlingMode } from './ToolErrorHandlingMode';
import { LargeResultHandling, largeResultHandling } from './LargeResultHandling';
import {
  ObjectJsonSchemaPropertyOutput,
  objectJsonSchemaPropertyOutput,
} from './ObjectJsonSchemaPropertyOutput';
import { DynamicVariablesConfig, dynamicVariablesConfig } from './DynamicVariablesConfig';
import { ToolExecutionMode, toolExecutionMode } from './ToolExecutionMode';

/**
 * A client tool is one that sends an event to the user's client to trigger something client side
 */
export interface ClientToolConfigOutput {
  name: string;
  /** Description of when the tool should be used and what it does. */
  description: string;
  /** The maximum time in seconds to wait for the tool call to complete. Must be between 1 and 120 seconds (inclusive), or -1 to wait for the client's response indefinitely (requires expects_response). */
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
  /** Schema for any parameters to pass to the client */
  parameters?: ObjectJsonSchemaPropertyOutput;
  /** If true, calling this tool should block the conversation until the client responds with some response which is passed to the llm. If false then we will continue the conversation without waiting for the client to respond, this is useful to show content to a user but not block the conversation */
  expectsResponse?: boolean;
  dynamicVariables?: DynamicVariablesConfig;
  executionMode?: ToolExecutionMode;
}
/**
 * zurg schema for the ClientToolConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const clientToolConfigOutput: core.serialization.Schema<any, ClientToolConfigOutput> =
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
    parameters: core.serialization.lazy(() => objectJsonSchemaPropertyOutput).optional(),
    expectsResponse: core.serialization.property(
      'expects_response',
      core.serialization.boolean().optional(),
    ),
    dynamicVariables: core.serialization.property(
      'dynamic_variables',
      core.serialization.lazy(() => dynamicVariablesConfig).optional(),
    ),
    executionMode: core.serialization.property(
      'execution_mode',
      core.serialization.lazy(() => toolExecutionMode).optional(),
    ),
  });
export const clientToolConfigOutputResponse = clientToolConfigOutput;
export const clientToolConfigOutputRequest = clientToolConfigOutput;
