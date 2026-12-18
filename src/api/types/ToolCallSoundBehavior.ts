import * as core from '../../core';

export const ToolCallSoundBehavior = {
  Auto: 'auto',
  Always: 'always',
} as const;

export type ToolCallSoundBehavior =
  (typeof ToolCallSoundBehavior)[keyof typeof ToolCallSoundBehavior];

export const toolCallSoundBehavior: core.serialization.Schema<any, ToolCallSoundBehavior> =
  core.serialization.enum_(['auto', 'always']);
