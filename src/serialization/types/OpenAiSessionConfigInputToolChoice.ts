import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiSessionConfigInputToolChoiceRequest,
  openAiSessionConfigInputToolChoiceResponse,
} from '../../api/types/OpenAiSessionConfigInputToolChoice';
import type { OpenAiToolChoiceFunction } from './OpenAiToolChoiceFunction';

export const OpenAiSessionConfigInputToolChoice: core.serialization.Schema<
  OpenAiSessionConfigInputToolChoice.Raw,
  ElevenLabs.OpenAiSessionConfigInputToolChoice
> = openAiSessionConfigInputToolChoiceResponse;

export declare namespace OpenAiSessionConfigInputToolChoice {
  export type Raw = string | OpenAiToolChoiceFunction.Raw;
}
