import * as core from '../../core';

export const AstStringNodeOutputType = {
  StringLiteral: 'string_literal',
} as const;

export type AstStringNodeOutputType =
  (typeof AstStringNodeOutputType)[keyof typeof AstStringNodeOutputType];

export const astStringNodeOutputType: core.serialization.Schema<any, AstStringNodeOutputType> =
  core.serialization.stringLiteral('string_literal');
