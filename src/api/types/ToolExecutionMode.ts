import * as core from '../../core';

export const ToolExecutionMode = {
  Immediate: 'immediate',
  PostToolSpeech: 'post_tool_speech',
  Async: 'async',
} as const;

export type ToolExecutionMode = (typeof ToolExecutionMode)[keyof typeof ToolExecutionMode];

export const toolExecutionMode: core.serialization.Schema<any, ToolExecutionMode> =
  core.serialization.enum_(['immediate', 'post_tool_speech', 'async']);
