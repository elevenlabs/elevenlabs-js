import * as core from '../../core';

export const AstEqualsOperatorNodeOutputType = {
  EqOperator: 'eq_operator',
} as const;

export type AstEqualsOperatorNodeOutputType =
  (typeof AstEqualsOperatorNodeOutputType)[keyof typeof AstEqualsOperatorNodeOutputType];

export const astEqualsOperatorNodeOutputType: core.serialization.Schema<
  any,
  AstEqualsOperatorNodeOutputType
> = core.serialization.stringLiteral('eq_operator');
