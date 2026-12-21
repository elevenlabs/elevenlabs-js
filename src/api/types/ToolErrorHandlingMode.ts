import * as core from '../../core';

export const ToolErrorHandlingMode = {
  Auto: 'auto',
  Summarized: 'summarized',
  Passthrough: 'passthrough',
  Hide: 'hide',
} as const;

export type ToolErrorHandlingMode =
  (typeof ToolErrorHandlingMode)[keyof typeof ToolErrorHandlingMode];

export const toolErrorHandlingMode: core.serialization.Schema<any, ToolErrorHandlingMode> =
  core.serialization.enum_(['auto', 'summarized', 'passthrough', 'hide']);
