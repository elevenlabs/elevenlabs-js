import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiSessionConfigOutputMaxResponseOutputTokensRequest,
  openAiSessionConfigOutputMaxResponseOutputTokensResponse,
} from '../../api/types/OpenAiSessionConfigOutputMaxResponseOutputTokens';
import type { MaxResponseOutputTokens22 } from './MaxResponseOutputTokens22';

export const OpenAiSessionConfigOutputMaxResponseOutputTokens: core.serialization.Schema<
  OpenAiSessionConfigOutputMaxResponseOutputTokens.Raw,
  ElevenLabs.OpenAiSessionConfigOutputMaxResponseOutputTokens
> = openAiSessionConfigOutputMaxResponseOutputTokensResponse;

export declare namespace OpenAiSessionConfigOutputMaxResponseOutputTokens {
  export type Raw = number | MaxResponseOutputTokens22.Raw;
}
