import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiSessionConfigOutputToolChoiceRequest,
  openAiSessionConfigOutputToolChoiceResponse,
} from '../../api/types/OpenAiSessionConfigOutputToolChoice';
import type { OpenAiToolChoiceFunction } from './OpenAiToolChoiceFunction';

export const OpenAiSessionConfigOutputToolChoice: core.serialization.Schema<
  OpenAiSessionConfigOutputToolChoice.Raw,
  ElevenLabs.OpenAiSessionConfigOutputToolChoice
> = openAiSessionConfigOutputToolChoiceResponse;

export declare namespace OpenAiSessionConfigOutputToolChoice {
  export type Raw = string | OpenAiToolChoiceFunction.Raw;
}
