import * as core from '../../core';

export const AstLessThanOrEqualsOperatorNodeOutputType = {
  LteOperator: 'lte_operator',
} as const;

export type AstLessThanOrEqualsOperatorNodeOutputType =
  (typeof AstLessThanOrEqualsOperatorNodeOutputType)[keyof typeof AstLessThanOrEqualsOperatorNodeOutputType];

export const astLessThanOrEqualsOperatorNodeOutputType: core.serialization.Schema<
  any,
  AstLessThanOrEqualsOperatorNodeOutputType
> = core.serialization.stringLiteral('lte_operator');
