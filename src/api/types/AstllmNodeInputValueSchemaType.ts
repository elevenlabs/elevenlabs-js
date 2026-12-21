import * as core from '../../core';

export const AstllmNodeInputValueSchemaType = {
  Llm: 'llm',
} as const;

export type AstllmNodeInputValueSchemaType =
  (typeof AstllmNodeInputValueSchemaType)[keyof typeof AstllmNodeInputValueSchemaType];

export const astllmNodeInputValueSchemaType: core.serialization.Schema<
  any,
  AstllmNodeInputValueSchemaType
> = core.serialization.stringLiteral('llm');
