import * as core from '../../core';

export const SayNodePromptMessageOutputType = {
  Prompt: 'prompt',
} as const;

export type SayNodePromptMessageOutputType =
  (typeof SayNodePromptMessageOutputType)[keyof typeof SayNodePromptMessageOutputType];

export const sayNodePromptMessageOutputType: core.serialization.Schema<
  any,
  SayNodePromptMessageOutputType
> = core.serialization.stringLiteral('prompt');
