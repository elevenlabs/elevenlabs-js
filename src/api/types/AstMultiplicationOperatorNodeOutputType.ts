import * as core from '../../core';

export const AstMultiplicationOperatorNodeOutputType = {
  MulOperator: 'mul_operator',
} as const;

export type AstMultiplicationOperatorNodeOutputType =
  (typeof AstMultiplicationOperatorNodeOutputType)[keyof typeof AstMultiplicationOperatorNodeOutputType];

export const astMultiplicationOperatorNodeOutputType: core.serialization.Schema<
  any,
  AstMultiplicationOperatorNodeOutputType
> = core.serialization.stringLiteral('mul_operator');
