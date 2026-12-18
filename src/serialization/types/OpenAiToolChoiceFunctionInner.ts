import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiToolChoiceFunctionInnerRequest,
  openAiToolChoiceFunctionInnerResponse,
} from '../../api/types/OpenAiToolChoiceFunctionInner';

export const OpenAiToolChoiceFunctionInner: core.serialization.Schema<
  OpenAiToolChoiceFunctionInner.Raw,
  ElevenLabs.OpenAiToolChoiceFunctionInner
> = openAiToolChoiceFunctionInnerResponse;

export declare namespace OpenAiToolChoiceFunctionInner {
  export interface Raw {
    name: string;
  }
}
