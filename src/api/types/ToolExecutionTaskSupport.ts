import * as core from '../../core';

export const ToolExecutionTaskSupport = {
  Forbidden: 'forbidden',
  Optional: 'optional',
  Required: 'required',
} as const;

export type ToolExecutionTaskSupport =
  (typeof ToolExecutionTaskSupport)[keyof typeof ToolExecutionTaskSupport];

export const toolExecutionTaskSupport: core.serialization.Schema<any, ToolExecutionTaskSupport> =
  core.serialization.enum_(['forbidden', 'optional', 'required']);
