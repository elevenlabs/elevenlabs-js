import * as core from '../../core';

export const AstNotEqualsOperatorNodeOutputType = {
  NeqOperator: 'neq_operator',
} as const;

export type AstNotEqualsOperatorNodeOutputType =
  (typeof AstNotEqualsOperatorNodeOutputType)[keyof typeof AstNotEqualsOperatorNodeOutputType];

export const astNotEqualsOperatorNodeOutputType: core.serialization.Schema<
  any,
  AstNotEqualsOperatorNodeOutputType
> = core.serialization.stringLiteral('neq_operator');
