import * as core from '../../../../../../../../core';

export const ToolCallSound23 = {
  Off: 'off',
} as const;

export type ToolCallSound23 = (typeof ToolCallSound23)[keyof typeof ToolCallSound23];

export const toolCallSound23: core.serialization.Schema<any, ToolCallSound23> =
  core.serialization.stringLiteral('off');
