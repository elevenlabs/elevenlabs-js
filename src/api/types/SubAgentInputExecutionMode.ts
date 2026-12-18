import * as core from '../../core';

export const SubAgentInputExecutionMode = {
  Immediate: 'immediate',
  Async: 'async',
} as const;

export type SubAgentInputExecutionMode =
  (typeof SubAgentInputExecutionMode)[keyof typeof SubAgentInputExecutionMode];

export const subAgentInputExecutionMode: core.serialization.Schema<
  any,
  SubAgentInputExecutionMode
> = core.serialization.enum_(['immediate', 'async']);
