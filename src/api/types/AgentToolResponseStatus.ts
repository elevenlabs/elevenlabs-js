import * as core from '../../core';

export const AgentToolResponseStatus = {
  Success: 'success',
  Error: 'error',
  Blocked: 'blocked',
  Skipped: 'skipped',
} as const;

export type AgentToolResponseStatus =
  (typeof AgentToolResponseStatus)[keyof typeof AgentToolResponseStatus];

export const agentToolResponseStatus: core.serialization.Schema<any, AgentToolResponseStatus> =
  core.serialization.enum_(['success', 'error', 'blocked', 'skipped']);
