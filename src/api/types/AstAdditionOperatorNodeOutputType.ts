import * as core from '../../core';

export const AstAdditionOperatorNodeOutputType = {
  AddOperator: 'add_operator',
} as const;

export type AstAdditionOperatorNodeOutputType =
  (typeof AstAdditionOperatorNodeOutputType)[keyof typeof AstAdditionOperatorNodeOutputType];

export const astAdditionOperatorNodeOutputType: core.serialization.Schema<
  any,
  AstAdditionOperatorNodeOutputType
> = core.serialization.stringLiteral('add_operator');
