import * as core from '../../core';
import { MaxResponseOutputTokens21, maxResponseOutputTokens21 } from './MaxResponseOutputTokens21';

export type OpenAiSessionConfigInputMaxResponseOutputTokens = number | MaxResponseOutputTokens21;

export const openAiSessionConfigInputMaxResponseOutputTokens: core.serialization.Schema<
  any,
  OpenAiSessionConfigInputMaxResponseOutputTokens
> = core.serialization.undiscriminatedUnion([
  core.serialization.number(),
  core.serialization.lazy(() => maxResponseOutputTokens21),
]);
export const openAiSessionConfigInputMaxResponseOutputTokensResponse =
  openAiSessionConfigInputMaxResponseOutputTokens;
export const openAiSessionConfigInputMaxResponseOutputTokensRequest =
  openAiSessionConfigInputMaxResponseOutputTokens;
