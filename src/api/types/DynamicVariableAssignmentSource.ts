import * as core from '../../core';

export const DynamicVariableAssignmentSource = {
  Response: 'response',
} as const;

export type DynamicVariableAssignmentSource =
  (typeof DynamicVariableAssignmentSource)[keyof typeof DynamicVariableAssignmentSource];

export const dynamicVariableAssignmentSource: core.serialization.Schema<
  any,
  DynamicVariableAssignmentSource
> = core.serialization.stringLiteral('response');
