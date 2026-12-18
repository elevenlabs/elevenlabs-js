import * as core from '../../core';

export const AstGreaterThanOperatorNodeOutputType = {
  GtOperator: 'gt_operator',
} as const;

export type AstGreaterThanOperatorNodeOutputType =
  (typeof AstGreaterThanOperatorNodeOutputType)[keyof typeof AstGreaterThanOperatorNodeOutputType];

export const astGreaterThanOperatorNodeOutputType: core.serialization.Schema<
  any,
  AstGreaterThanOperatorNodeOutputType
> = core.serialization.stringLiteral('gt_operator');
