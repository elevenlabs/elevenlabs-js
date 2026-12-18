import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { openAiToolChoiceFunctionType } from '../../api/types/OpenAiToolChoiceFunctionType';

export const OpenAiToolChoiceFunctionType: core.serialization.Schema<
  OpenAiToolChoiceFunctionType.Raw,
  ElevenLabs.OpenAiToolChoiceFunctionType
> = openAiToolChoiceFunctionType;

export declare namespace OpenAiToolChoiceFunctionType {
  export type Raw = 'function';
}
