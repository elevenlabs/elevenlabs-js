import * as core from '../../core';
import { PreToolSpeechMode, preToolSpeechMode } from './PreToolSpeechMode';
import { ToolInterruptionMode, toolInterruptionMode } from './ToolInterruptionMode';
import {
  McpToolConfigOverrideOutputToolCallSound,
  mcpToolConfigOverrideOutputToolCallSound,
} from './McpToolConfigOverrideOutputToolCallSound';
import { ToolCallSoundBehavior, toolCallSoundBehavior } from './ToolCallSoundBehavior';
import { ToolExecutionMode, toolExecutionMode } from './ToolExecutionMode';
import { LargeResultHandling, largeResultHandling } from './LargeResultHandling';
import { DynamicVariableAssignment, dynamicVariableAssignment } from './DynamicVariableAssignment';
import {
  ToolResponseMockConfigOutput,
  toolResponseMockConfigOutput,
} from './ToolResponseMockConfigOutput';
import {
  McpToolConfigOverrideOutputInputOverridesValue,
  mcpToolConfigOverrideOutputInputOverridesValue,
} from './McpToolConfigOverrideOutputInputOverridesValue';

export interface McpToolConfigOverrideOutput {
  /** The name of the MCP tool */
  toolName: string;
  /** DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool. */
  forcePreToolSpeech?: boolean;
  /** If set, overrides the server's pre_tool_speech setting for this tool. */
  preToolSpeech?: PreToolSpeechMode;
  /** DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool. */
  disableInterruptions?: boolean;
  /** If set, overrides the server's interruption_mode setting for this tool. */
  interruptionMode?: ToolInterruptionMode;
  /** Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default). */
  toolCallSound?: McpToolConfigOverrideOutputToolCallSound;
  /** If set, overrides the server's tool_call_sound_behavior setting for this tool */
  toolCallSoundBehavior?: ToolCallSoundBehavior;
  /** If set, overrides the server's execution_mode setting for this tool */
  executionMode?: ToolExecutionMode;
  /** If set, replaces the server's whole large_result_handling setting for this tool. */
  largeResultHandling?: LargeResultHandling;
  /** If set, overrides the server's response timeout for this MCP tool (seconds). */
  responseTimeoutSecs?: number;
  /** Dynamic variable assignments for this MCP tool */
  assignments?: DynamicVariableAssignment[];
  /** Mapping of json path to input override configuration */
  inputOverrides?: Record<string, McpToolConfigOverrideOutputInputOverridesValue>;
  /** Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins. */
  responseMocks?: ToolResponseMockConfigOutput[];
}
/**
 * zurg schema for the McpToolConfigOverrideOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpToolConfigOverrideOutput: core.serialization.Schema<
  any,
  McpToolConfigOverrideOutput
> = core.serialization.object({
  toolName: core.serialization.property('tool_name', core.serialization.string()),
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
    core.serialization.lazy(() => mcpToolConfigOverrideOutputToolCallSound).optional(),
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
  assignments: core.serialization
    .list(core.serialization.lazy(() => dynamicVariableAssignment))
    .optional(),
  inputOverrides: core.serialization.property(
    'input_overrides',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => mcpToolConfigOverrideOutputInputOverridesValue),
      )
      .optional(),
  ),
  responseMocks: core.serialization.property(
    'response_mocks',
    core.serialization.list(core.serialization.lazy(() => toolResponseMockConfigOutput)).optional(),
  ),
});
export const mcpToolConfigOverrideOutputResponse = mcpToolConfigOverrideOutput;
export const mcpToolConfigOverrideOutputRequest = mcpToolConfigOverrideOutput;
