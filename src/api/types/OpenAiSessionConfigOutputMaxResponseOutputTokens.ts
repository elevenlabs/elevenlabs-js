import * as core from '../../core';
import { MaxResponseOutputTokens22, maxResponseOutputTokens22 } from './MaxResponseOutputTokens22';

export type OpenAiSessionConfigOutputMaxResponseOutputTokens = number | MaxResponseOutputTokens22;

export const openAiSessionConfigOutputMaxResponseOutputTokens: core.serialization.Schema<
  any,
  OpenAiSessionConfigOutputMaxResponseOutputTokens
> = core.serialization.undiscriminatedUnion([
  core.serialization.number(),
  core.serialization.lazy(() => maxResponseOutputTokens22),
]);
export const openAiSessionConfigOutputMaxResponseOutputTokensResponse =
  openAiSessionConfigOutputMaxResponseOutputTokens;
export const openAiSessionConfigOutputMaxResponseOutputTokensRequest =
  openAiSessionConfigOutputMaxResponseOutputTokens;
