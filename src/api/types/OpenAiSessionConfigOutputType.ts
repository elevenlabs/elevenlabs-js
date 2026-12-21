import * as core from '../../core';

export const OpenAiSessionConfigOutputType = {
  Realtime: 'realtime',
} as const;

export type OpenAiSessionConfigOutputType =
  (typeof OpenAiSessionConfigOutputType)[keyof typeof OpenAiSessionConfigOutputType];

export const openAiSessionConfigOutputType: core.serialization.Schema<
  any,
  OpenAiSessionConfigOutputType
> = core.serialization.stringLiteral('realtime');
