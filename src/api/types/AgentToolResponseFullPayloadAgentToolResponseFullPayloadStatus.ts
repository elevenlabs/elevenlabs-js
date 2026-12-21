import * as core from '../../core';

export const AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus = {
  Success: 'success',
  Error: 'error',
  Blocked: 'blocked',
  Skipped: 'skipped',
} as const;

export type AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus =
  (typeof AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus)[keyof typeof AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus];

export const agentToolResponseFullPayloadAgentToolResponseFullPayloadStatus: core.serialization.Schema<
  any,
  AgentToolResponseFullPayloadAgentToolResponseFullPayloadStatus
> = core.serialization.enum_(['success', 'error', 'blocked', 'skipped']);
