import * as core from '../../core';

export const AstllmNodeOutputType = {
  Llm: 'llm',
} as const;

export type AstllmNodeOutputType = (typeof AstllmNodeOutputType)[keyof typeof AstllmNodeOutputType];

export const astllmNodeOutputType: core.serialization.Schema<any, AstllmNodeOutputType> =
  core.serialization.stringLiteral('llm');
