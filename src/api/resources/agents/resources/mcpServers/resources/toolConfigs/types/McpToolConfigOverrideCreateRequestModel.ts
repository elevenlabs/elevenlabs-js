import * as core from '../../../../../../../../core';
import { PreToolSpeechMode, preToolSpeechMode } from '../../../../../../../types/PreToolSpeechMode';
import {
  ToolInterruptionMode,
  toolInterruptionMode,
} from '../../../../../../../types/ToolInterruptionMode';
import {
  McpToolConfigOverrideCreateRequestModelToolCallSound,
  mcpToolConfigOverrideCreateRequestModelToolCallSound,
} from './McpToolConfigOverrideCreateRequestModelToolCallSound';
import {
  ToolCallSoundBehavior,
  toolCallSoundBehavior,
} from '../../../../../../../types/ToolCallSoundBehavior';
import { ToolExecutionMode, toolExecutionMode } from '../../../../../../../types/ToolExecutionMode';
import {
  LargeResultHandling,
  largeResultHandling,
} from '../../../../../../../types/LargeResultHandling';
import {
  DynamicVariableAssignment,
  dynamicVariableAssignment,
} from '../../../../../../../types/DynamicVariableAssignment';
import {
  ToolResponseMockConfigInput,
  toolResponseMockConfigInput,
} from '../../../../../../../types/ToolResponseMockConfigInput';
import {
  McpToolConfigOverrideCreateRequestModelInputOverridesValue,
  mcpToolConfigOverrideCreateRequestModelInputOverridesValue,
} from './McpToolConfigOverrideCreateRequestModelInputOverridesValue';
import { McpToolConfigOverrideCreateRequestModel } from '../client/requests/McpToolConfigOverrideCreateRequestModel';

export type { McpToolConfigOverrideCreateRequestModel };
/**
 * zurg schema for the McpToolConfigOverrideCreateRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mcpToolConfigOverrideCreateRequestModel = core.serialization.object({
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
    core.serialization.lazy(() => mcpToolConfigOverrideCreateRequestModelToolCallSound).optional(),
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
        core.serialization.lazy(() => mcpToolConfigOverrideCreateRequestModelInputOverridesValue),
      )
      .optional(),
  ),
  responseMocks: core.serialization.property(
    'response_mocks',
    core.serialization.list(core.serialization.lazy(() => toolResponseMockConfigInput)).optional(),
  ),
  toolName: core.serialization.property('tool_name', core.serialization.string()),
});
export const mcpToolConfigOverrideCreateRequestModelResponse =
  mcpToolConfigOverrideCreateRequestModel;
export const mcpToolConfigOverrideCreateRequestModelRequest =
  mcpToolConfigOverrideCreateRequestModel;
