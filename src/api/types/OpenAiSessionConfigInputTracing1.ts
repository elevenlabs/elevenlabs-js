import * as core from '../../core';

export const OpenAiSessionConfigInputTracing1 = {
  Auto: 'auto',
} as const;

export type OpenAiSessionConfigInputTracing1 =
  (typeof OpenAiSessionConfigInputTracing1)[keyof typeof OpenAiSessionConfigInputTracing1];

export const openAiSessionConfigInputTracing1: core.serialization.Schema<
  any,
  OpenAiSessionConfigInputTracing1
> = core.serialization.stringLiteral('auto');
