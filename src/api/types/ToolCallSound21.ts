import * as core from '../../core';

export const ToolCallSound21 = {
  Off: 'off',
} as const;

export type ToolCallSound21 = (typeof ToolCallSound21)[keyof typeof ToolCallSound21];

export const toolCallSound21: core.serialization.Schema<any, ToolCallSound21> =
  core.serialization.stringLiteral('off');
