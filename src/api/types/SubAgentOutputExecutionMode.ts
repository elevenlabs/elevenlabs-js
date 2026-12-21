import * as core from '../../core';

export const SubAgentOutputExecutionMode = {
  Immediate: 'immediate',
  Async: 'async',
} as const;

export type SubAgentOutputExecutionMode =
  (typeof SubAgentOutputExecutionMode)[keyof typeof SubAgentOutputExecutionMode];

export const subAgentOutputExecutionMode: core.serialization.Schema<
  any,
  SubAgentOutputExecutionMode
> = core.serialization.enum_(['immediate', 'async']);
