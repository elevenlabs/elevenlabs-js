import * as core from '../../core';

export const OpenAiToolChoiceFunctionType = {
  Function: 'function',
} as const;

export type OpenAiToolChoiceFunctionType =
  (typeof OpenAiToolChoiceFunctionType)[keyof typeof OpenAiToolChoiceFunctionType];

export const openAiToolChoiceFunctionType: core.serialization.Schema<
  any,
  OpenAiToolChoiceFunctionType
> = core.serialization.stringLiteral('function');
