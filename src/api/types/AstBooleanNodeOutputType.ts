import * as core from '../../core';

export const AstBooleanNodeOutputType = {
  BooleanLiteral: 'boolean_literal',
} as const;

export type AstBooleanNodeOutputType =
  (typeof AstBooleanNodeOutputType)[keyof typeof AstBooleanNodeOutputType];

export const astBooleanNodeOutputType: core.serialization.Schema<any, AstBooleanNodeOutputType> =
  core.serialization.stringLiteral('boolean_literal');
