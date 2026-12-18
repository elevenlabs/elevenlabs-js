import * as core from '../../core';

export const AgentOutputStatus = {
  InProgress: 'in_progress',
  Completed: 'completed',
  RequiresAction: 'requires_action',
  Failed: 'failed',
  TimedOut: 'timed_out',
  Interrupted: 'interrupted',
} as const;

export type AgentOutputStatus = (typeof AgentOutputStatus)[keyof typeof AgentOutputStatus];

export const agentOutputStatus: core.serialization.Schema<any, AgentOutputStatus> =
  core.serialization.enum_([
    'in_progress',
    'completed',
    'requires_action',
    'failed',
    'timed_out',
    'interrupted',
  ]);
