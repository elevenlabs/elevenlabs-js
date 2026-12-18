import * as core from '../../core';

export const AstGreaterThanOrEqualsOperatorNodeOutputType = {
  GteOperator: 'gte_operator',
} as const;

export type AstGreaterThanOrEqualsOperatorNodeOutputType =
  (typeof AstGreaterThanOrEqualsOperatorNodeOutputType)[keyof typeof AstGreaterThanOrEqualsOperatorNodeOutputType];

export const astGreaterThanOrEqualsOperatorNodeOutputType: core.serialization.Schema<
  any,
  AstGreaterThanOrEqualsOperatorNodeOutputType
> = core.serialization.stringLiteral('gte_operator');
