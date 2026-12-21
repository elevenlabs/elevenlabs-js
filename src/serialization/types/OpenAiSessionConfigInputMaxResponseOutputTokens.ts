import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiSessionConfigInputMaxResponseOutputTokensRequest,
  openAiSessionConfigInputMaxResponseOutputTokensResponse,
} from '../../api/types/OpenAiSessionConfigInputMaxResponseOutputTokens';
import type { MaxResponseOutputTokens21 } from './MaxResponseOutputTokens21';

export const OpenAiSessionConfigInputMaxResponseOutputTokens: core.serialization.Schema<
  OpenAiSessionConfigInputMaxResponseOutputTokens.Raw,
  ElevenLabs.OpenAiSessionConfigInputMaxResponseOutputTokens
> = openAiSessionConfigInputMaxResponseOutputTokensResponse;

export declare namespace OpenAiSessionConfigInputMaxResponseOutputTokens {
  export type Raw = number | MaxResponseOutputTokens21.Raw;
}
