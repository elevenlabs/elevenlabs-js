import * as core from '../../core';

export const AstLessThanOperatorNodeOutputType = {
  LtOperator: 'lt_operator',
} as const;

export type AstLessThanOperatorNodeOutputType =
  (typeof AstLessThanOperatorNodeOutputType)[keyof typeof AstLessThanOperatorNodeOutputType];

export const astLessThanOperatorNodeOutputType: core.serialization.Schema<
  any,
  AstLessThanOperatorNodeOutputType
> = core.serialization.stringLiteral('lt_operator');
