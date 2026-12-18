import * as core from '../../core';

export const WorkflowLlmConditionModelOutputType = {
  Llm: 'llm',
} as const;

export type WorkflowLlmConditionModelOutputType =
  (typeof WorkflowLlmConditionModelOutputType)[keyof typeof WorkflowLlmConditionModelOutputType];

export const workflowLlmConditionModelOutputType: core.serialization.Schema<
  any,
  WorkflowLlmConditionModelOutputType
> = core.serialization.stringLiteral('llm');
