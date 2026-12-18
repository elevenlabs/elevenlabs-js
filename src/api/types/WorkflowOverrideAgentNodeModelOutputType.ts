import * as core from '../../core';

export const WorkflowOverrideAgentNodeModelOutputType = {
  OverrideAgent: 'override_agent',
} as const;

export type WorkflowOverrideAgentNodeModelOutputType =
  (typeof WorkflowOverrideAgentNodeModelOutputType)[keyof typeof WorkflowOverrideAgentNodeModelOutputType];

export const workflowOverrideAgentNodeModelOutputType: core.serialization.Schema<
  any,
  WorkflowOverrideAgentNodeModelOutputType
> = core.serialization.stringLiteral('override_agent');
