import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateInputErrorMessageType } from '../../api/types/TranslateInputErrorMessageType';

export const TranslateInputErrorMessageType: core.serialization.Schema<
  TranslateInputErrorMessageType.Raw,
  ElevenLabs.TranslateInputErrorMessageType
> = translateInputErrorMessageType;

export declare namespace TranslateInputErrorMessageType {
  export type Raw = 'input_error';
}
