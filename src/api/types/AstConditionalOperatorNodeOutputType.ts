import * as core from '../../core';

export const AstConditionalOperatorNodeOutputType = {
  ConditionalOperator: 'conditional_operator',
} as const;

export type AstConditionalOperatorNodeOutputType =
  (typeof AstConditionalOperatorNodeOutputType)[keyof typeof AstConditionalOperatorNodeOutputType];

export const astConditionalOperatorNodeOutputType: core.serialization.Schema<
  any,
  AstConditionalOperatorNodeOutputType
> = core.serialization.stringLiteral('conditional_operator');
