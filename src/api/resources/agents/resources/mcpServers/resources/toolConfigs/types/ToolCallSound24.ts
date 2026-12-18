import * as core from '../../../../../../../../core';

export const ToolCallSound24 = {
  Off: 'off',
} as const;

export type ToolCallSound24 = (typeof ToolCallSound24)[keyof typeof ToolCallSound24];

export const toolCallSound24: core.serialization.Schema<any, ToolCallSound24> =
  core.serialization.stringLiteral('off');
