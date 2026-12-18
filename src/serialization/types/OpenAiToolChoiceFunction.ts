import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiToolChoiceFunctionRequest,
  openAiToolChoiceFunctionResponse,
} from '../../api/types/OpenAiToolChoiceFunction';
import type { OpenAiToolChoiceFunctionInner } from './OpenAiToolChoiceFunctionInner';
import type { OpenAiToolChoiceFunctionType } from './OpenAiToolChoiceFunctionType';

export const OpenAiToolChoiceFunction: core.serialization.Schema<
  OpenAiToolChoiceFunction.Raw,
  ElevenLabs.OpenAiToolChoiceFunction
> = openAiToolChoiceFunctionResponse;

export declare namespace OpenAiToolChoiceFunction {
  export interface Raw {
    type?: OpenAiToolChoiceFunctionType.Raw | null;
    function: OpenAiToolChoiceFunctionInner.Raw;
  }
}
