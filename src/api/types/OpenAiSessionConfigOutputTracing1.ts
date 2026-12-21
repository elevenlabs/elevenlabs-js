import * as core from '../../core';

export const OpenAiSessionConfigOutputTracing1 = {
  Auto: 'auto',
} as const;

export type OpenAiSessionConfigOutputTracing1 =
  (typeof OpenAiSessionConfigOutputTracing1)[keyof typeof OpenAiSessionConfigOutputTracing1];

export const openAiSessionConfigOutputTracing1: core.serialization.Schema<
  any,
  OpenAiSessionConfigOutputTracing1
> = core.serialization.stringLiteral('auto');
