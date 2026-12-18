import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateErrorMessageType } from '../../api/types/TranslateErrorMessageType';

export const TranslateErrorMessageType: core.serialization.Schema<
  TranslateErrorMessageType.Raw,
  ElevenLabs.TranslateErrorMessageType
> = translateErrorMessageType;

export declare namespace TranslateErrorMessageType {
  export type Raw = 'error';
}
