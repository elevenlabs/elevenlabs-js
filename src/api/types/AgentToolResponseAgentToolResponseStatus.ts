import * as core from '../../core';

export const AgentToolResponseAgentToolResponseStatus = {
  Success: 'success',
  Error: 'error',
  Blocked: 'blocked',
  Skipped: 'skipped',
} as const;

export type AgentToolResponseAgentToolResponseStatus =
  (typeof AgentToolResponseAgentToolResponseStatus)[keyof typeof AgentToolResponseAgentToolResponseStatus];

export const agentToolResponseAgentToolResponseStatus: core.serialization.Schema<
  any,
  AgentToolResponseAgentToolResponseStatus
> = core.serialization.enum_(['success', 'error', 'blocked', 'skipped']);
