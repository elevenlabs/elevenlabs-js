import * as core from '../../core';

export const ToolInterruptionMode = {
  Allow: 'allow',
  DisableDuringTool: 'disable_during_tool',
  DisableDuringToolAndTurn: 'disable_during_tool_and_turn',
} as const;

export type ToolInterruptionMode = (typeof ToolInterruptionMode)[keyof typeof ToolInterruptionMode];

export const toolInterruptionMode: core.serialization.Schema<any, ToolInterruptionMode> =
  core.serialization.enum_(['allow', 'disable_during_tool', 'disable_during_tool_and_turn']);
