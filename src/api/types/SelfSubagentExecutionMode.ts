import * as core from '../../core';

export const SelfSubagentExecutionMode = {
  Immediate: 'immediate',
  Async: 'async',
} as const;

export type SelfSubagentExecutionMode =
  (typeof SelfSubagentExecutionMode)[keyof typeof SelfSubagentExecutionMode];

export const selfSubagentExecutionMode: core.serialization.Schema<any, SelfSubagentExecutionMode> =
  core.serialization.enum_(['immediate', 'async']);
