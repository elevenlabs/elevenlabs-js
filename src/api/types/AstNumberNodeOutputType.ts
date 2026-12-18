import * as core from '../../core';

export const AstNumberNodeOutputType = {
  NumberLiteral: 'number_literal',
} as const;

export type AstNumberNodeOutputType =
  (typeof AstNumberNodeOutputType)[keyof typeof AstNumberNodeOutputType];

export const astNumberNodeOutputType: core.serialization.Schema<any, AstNumberNodeOutputType> =
  core.serialization.stringLiteral('number_literal');
