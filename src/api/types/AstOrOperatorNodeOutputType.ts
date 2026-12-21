import * as core from '../../core';

export const AstOrOperatorNodeOutputType = {
  OrOperator: 'or_operator',
} as const;

export type AstOrOperatorNodeOutputType =
  (typeof AstOrOperatorNodeOutputType)[keyof typeof AstOrOperatorNodeOutputType];

export const astOrOperatorNodeOutputType: core.serialization.Schema<
  any,
  AstOrOperatorNodeOutputType
> = core.serialization.stringLiteral('or_operator');
