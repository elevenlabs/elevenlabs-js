import * as core from '../../core';

export const AstDynamicVariableNodeOutputType = {
  DynamicVariable: 'dynamic_variable',
} as const;

export type AstDynamicVariableNodeOutputType =
  (typeof AstDynamicVariableNodeOutputType)[keyof typeof AstDynamicVariableNodeOutputType];

export const astDynamicVariableNodeOutputType: core.serialization.Schema<
  any,
  AstDynamicVariableNodeOutputType
> = core.serialization.stringLiteral('dynamic_variable');
