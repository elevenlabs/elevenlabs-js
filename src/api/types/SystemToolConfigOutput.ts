import * as core from '../../core';
import {
  SystemToolConfigOutputType,
  systemToolConfigOutputType,
} from './SystemToolConfigOutputType';
import { ToolInterruptionMode, toolInterruptionMode } from './ToolInterruptionMode';
import { PreToolSpeechMode, preToolSpeechMode } from './PreToolSpeechMode';
import { DynamicVariableAssignment, dynamicVariableAssignment } from './DynamicVariableAssignment';
import { ToolCallSoundType, toolCallSoundType } from './ToolCallSoundType';
import { ToolCallSoundBehavior, toolCallSoundBehavior } from './ToolCallSoundBehavior';
import { ToolErrorHandlingMode, toolErrorHandlingMode } from './ToolErrorHandlingMode';
import { LargeResultHandling, largeResultHandling } from './LargeResultHandling';
import {
  SystemToolConfigOutputParams,
  systemToolConfigOutputParams,
} from './SystemToolConfigOutputParams';

/**
 * A system tool is a tool that is used to call a system method in the server
 */
export interface SystemToolConfigOutput {
  /** The type of tool */
  type?: 'system';
  name: string;
  /** Description of when the tool should be used and what it does. Leave empty to use the default description that's optimized for the specific tool type. */
  description?: string;
  /** The maximum time in seconds to wait for the tool call to complete. */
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
  params: SystemToolConfigOutputParams;
}
/**
 * zurg schema for the SystemToolConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const systemToolConfigOutput: core.serialization.Schema<any, SystemToolConfigOutput> =
  core.serialization.object({
    type: core.serialization.lazy(() => systemToolConfigOutputType).optional(),
    name: core.serialization.string(),
    description: core.serialization.string().optional(),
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
    params: core.serialization.lazy(() => systemToolConfigOutputParams),
  }) as unknown as core.serialization.Schema<any, SystemToolConfigOutput>;
export const systemToolConfigOutputResponse = systemToolConfigOutput;
export const systemToolConfigOutputRequest = systemToolConfigOutput;
