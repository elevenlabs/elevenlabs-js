import * as core from '../../core';

export const SayNodeLiteralMessageOutputType = {
  Literal: 'literal',
} as const;

export type SayNodeLiteralMessageOutputType =
  (typeof SayNodeLiteralMessageOutputType)[keyof typeof SayNodeLiteralMessageOutputType];

export const sayNodeLiteralMessageOutputType: core.serialization.Schema<
  any,
  SayNodeLiteralMessageOutputType
> = core.serialization.stringLiteral('literal');
