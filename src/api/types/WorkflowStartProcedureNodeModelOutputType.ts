import * as core from '../../core';

export const WorkflowStartProcedureNodeModelOutputType = {
  StartProcedure: 'start_procedure',
} as const;

export type WorkflowStartProcedureNodeModelOutputType =
  (typeof WorkflowStartProcedureNodeModelOutputType)[keyof typeof WorkflowStartProcedureNodeModelOutputType];

export const workflowStartProcedureNodeModelOutputType: core.serialization.Schema<
  any,
  WorkflowStartProcedureNodeModelOutputType
> = core.serialization.stringLiteral('start_procedure');
