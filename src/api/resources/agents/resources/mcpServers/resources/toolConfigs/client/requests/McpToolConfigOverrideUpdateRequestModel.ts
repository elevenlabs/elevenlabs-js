import {
  PreToolSpeechMode,
  preToolSpeechMode,
} from '../../../../../../../../types/PreToolSpeechMode';
import {
  ToolInterruptionMode,
  toolInterruptionMode,
} from '../../../../../../../../types/ToolInterruptionMode';
import {
  McpToolConfigOverrideUpdateRequestModelToolCallSound,
  mcpToolConfigOverrideUpdateRequestModelToolCallSound,
} from '../../types/McpToolConfigOverrideUpdateRequestModelToolCallSound';
import {
  ToolCallSoundBehavior,
  toolCallSoundBehavior,
} from '../../../../../../../../types/ToolCallSoundBehavior';
import {
  ToolExecutionMode,
  toolExecutionMode,
} from '../../../../../../../../types/ToolExecutionMode';
import {
  LargeResultHandling,
  largeResultHandling,
} from '../../../../../../../../types/LargeResultHandling';
import {
  DynamicVariableAssignment,
  dynamicVariableAssignment,
} from '../../../../../../../../types/DynamicVariableAssignment';
import {
  McpToolConfigOverrideUpdateRequestModelInputOverridesValue,
  mcpToolConfigOverrideUpdateRequestModelInputOverridesValue,
} from '../../types/McpToolConfigOverrideUpdateRequestModelInputOverridesValue';
import {
  ToolResponseMockConfigInput,
  toolResponseMockConfigInput,
} from '../../../../../../../../types/ToolResponseMockConfigInput';

export interface McpToolConfigOverrideUpdateRequestModel {
  /** Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production. */
  environment?: string;
  /** DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool. */
  forcePreToolSpeech?: boolean;
  /** If set, overrides the server's pre_tool_speech setting for this tool. */
  preToolSpeech?: PreToolSpeechMode;
  /** DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool. */
  disableInterruptions?: boolean;
  /** If set, overrides the server's interruption_mode setting for this tool. */
  interruptionMode?: ToolInterruptionMode;
  /** Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default). */
  toolCallSound?: McpToolConfigOverrideUpdateRequestModelToolCallSound;
  /** If set, overrides the server's tool_call_sound_behavior setting for this tool */
  toolCallSoundBehavior?: ToolCallSoundBehavior;
  /** If set, overrides the server's execution_mode setting for this tool */
  executionMode?: ToolExecutionMode;
  /** If set, replaces the server's whole large_result_handling setting for this tool. */
  largeResultHandling?: LargeResultHandling;
  /** If set, overrides the server's response timeout for this MCP tool. */
  responseTimeoutSecs?: number;
  /** Dynamic variable assignments for this MCP tool */
  assignments?: DynamicVariableAssignment[];
  /** Mapping of json path to input override configuration */
  inputOverrides?: Record<string, McpToolConfigOverrideUpdateRequestModelInputOverridesValue>;
  /** Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins. */
  responseMocks?: ToolResponseMockConfigInput[];
}
