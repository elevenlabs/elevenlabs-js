import * as core from '../../core';

export const AstNullNodeOutputType = {
  NullLiteral: 'null_literal',
} as const;

export type AstNullNodeOutputType =
  (typeof AstNullNodeOutputType)[keyof typeof AstNullNodeOutputType];

export const astNullNodeOutputType: core.serialization.Schema<any, AstNullNodeOutputType> =
  core.serialization.stringLiteral('null_literal');
