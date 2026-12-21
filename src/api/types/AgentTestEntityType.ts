import * as core from '../../core';

export const AgentTestEntityType = {
  Test: 'test',
  Folder: 'folder',
} as const;

export type AgentTestEntityType = (typeof AgentTestEntityType)[keyof typeof AgentTestEntityType];

export const agentTestEntityType: core.serialization.Schema<any, AgentTestEntityType> =
  core.serialization.enum_(['test', 'folder']);
