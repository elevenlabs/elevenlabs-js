import * as core from '../../core';

export const OpenAiSessionConfigInputType = {
  Realtime: 'realtime',
} as const;

export type OpenAiSessionConfigInputType =
  (typeof OpenAiSessionConfigInputType)[keyof typeof OpenAiSessionConfigInputType];

export const openAiSessionConfigInputType: core.serialization.Schema<
  any,
  OpenAiSessionConfigInputType
> = core.serialization.stringLiteral('realtime');
