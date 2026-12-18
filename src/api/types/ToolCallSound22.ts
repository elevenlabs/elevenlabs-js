import * as core from '../../core';

export const ToolCallSound22 = {
  Off: 'off',
} as const;

export type ToolCallSound22 = (typeof ToolCallSound22)[keyof typeof ToolCallSound22];

export const toolCallSound22: core.serialization.Schema<any, ToolCallSound22> =
  core.serialization.stringLiteral('off');
