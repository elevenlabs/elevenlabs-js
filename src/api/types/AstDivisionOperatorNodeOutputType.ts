import * as core from '../../core';

export const AstDivisionOperatorNodeOutputType = {
  DivOperator: 'div_operator',
} as const;

export type AstDivisionOperatorNodeOutputType =
  (typeof AstDivisionOperatorNodeOutputType)[keyof typeof AstDivisionOperatorNodeOutputType];

export const astDivisionOperatorNodeOutputType: core.serialization.Schema<
  any,
  AstDivisionOperatorNodeOutputType
> = core.serialization.stringLiteral('div_operator');
