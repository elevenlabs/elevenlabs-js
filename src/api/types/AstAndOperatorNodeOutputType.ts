import * as core from '../../core';

export const AstAndOperatorNodeOutputType = {
  AndOperator: 'and_operator',
} as const;

export type AstAndOperatorNodeOutputType =
  (typeof AstAndOperatorNodeOutputType)[keyof typeof AstAndOperatorNodeOutputType];

export const astAndOperatorNodeOutputType: core.serialization.Schema<
  any,
  AstAndOperatorNodeOutputType
> = core.serialization.stringLiteral('and_operator');
