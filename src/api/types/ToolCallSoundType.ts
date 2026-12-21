import * as core from '../../core';

export const ToolCallSoundType = {
  Typing: 'typing',
  Elevator1: 'elevator1',
  Elevator2: 'elevator2',
  Elevator3: 'elevator3',
  Elevator4: 'elevator4',
} as const;

export type ToolCallSoundType = (typeof ToolCallSoundType)[keyof typeof ToolCallSoundType];

export const toolCallSoundType: core.serialization.Schema<any, ToolCallSoundType> =
  core.serialization.enum_(['typing', 'elevator1', 'elevator2', 'elevator3', 'elevator4']);
