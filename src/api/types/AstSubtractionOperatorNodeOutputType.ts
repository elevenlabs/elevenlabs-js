import * as core from '../../core';

export const AstSubtractionOperatorNodeOutputType = {
  SubOperator: 'sub_operator',
} as const;

export type AstSubtractionOperatorNodeOutputType =
  (typeof AstSubtractionOperatorNodeOutputType)[keyof typeof AstSubtractionOperatorNodeOutputType];

export const astSubtractionOperatorNodeOutputType: core.serialization.Schema<
  any,
  AstSubtractionOperatorNodeOutputType
> = core.serialization.stringLiteral('sub_operator');
