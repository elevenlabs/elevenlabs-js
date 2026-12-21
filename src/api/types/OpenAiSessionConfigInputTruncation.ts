import * as core from '../../core';

export type OpenAiSessionConfigInputTruncation = string | Record<string, unknown>;

export const openAiSessionConfigInputTruncation: core.serialization.Schema<
  any,
  OpenAiSessionConfigInputTruncation
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.record(core.serialization.string(), core.serialization.unknown()),
]);
export const openAiSessionConfigInputTruncationResponse = openAiSessionConfigInputTruncation;
export const openAiSessionConfigInputTruncationRequest = openAiSessionConfigInputTruncation;
