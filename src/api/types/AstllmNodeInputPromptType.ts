import * as core from '../../core';

export const AstllmNodeInputPromptType = {
  Llm: 'llm',
} as const;

export type AstllmNodeInputPromptType =
  (typeof AstllmNodeInputPromptType)[keyof typeof AstllmNodeInputPromptType];

export const astllmNodeInputPromptType: core.serialization.Schema<any, AstllmNodeInputPromptType> =
  core.serialization.stringLiteral('llm');
