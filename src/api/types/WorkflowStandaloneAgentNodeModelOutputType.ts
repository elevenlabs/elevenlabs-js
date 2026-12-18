import * as core from '../../core';

export const WorkflowStandaloneAgentNodeModelOutputType = {
  StandaloneAgent: 'standalone_agent',
} as const;

export type WorkflowStandaloneAgentNodeModelOutputType =
  (typeof WorkflowStandaloneAgentNodeModelOutputType)[keyof typeof WorkflowStandaloneAgentNodeModelOutputType];

export const workflowStandaloneAgentNodeModelOutputType: core.serialization.Schema<
  any,
  WorkflowStandaloneAgentNodeModelOutputType
> = core.serialization.stringLiteral('standalone_agent');
