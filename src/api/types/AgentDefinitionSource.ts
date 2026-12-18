import * as core from '../../core';

export const AgentDefinitionSource = {
  Cli: 'cli',
  Ui: 'ui',
  Api: 'api',
  Template: 'template',
  Architect: 'architect',
  Mcp: 'mcp',
  Unknown: 'unknown',
} as const;

export type AgentDefinitionSource =
  (typeof AgentDefinitionSource)[keyof typeof AgentDefinitionSource];

export const agentDefinitionSource: core.serialization.Schema<any, AgentDefinitionSource> =
  core.serialization.enum_(['cli', 'ui', 'api', 'template', 'architect', 'mcp', 'unknown']);
