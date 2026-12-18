import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiSessionConfigInputTruncationRequest,
  openAiSessionConfigInputTruncationResponse,
} from '../../api/types/OpenAiSessionConfigInputTruncation';

export const OpenAiSessionConfigInputTruncation: core.serialization.Schema<
  OpenAiSessionConfigInputTruncation.Raw,
  ElevenLabs.OpenAiSessionConfigInputTruncation
> = openAiSessionConfigInputTruncationResponse;

export declare namespace OpenAiSessionConfigInputTruncation {
  export type Raw = string | Record<string, unknown>;
}
