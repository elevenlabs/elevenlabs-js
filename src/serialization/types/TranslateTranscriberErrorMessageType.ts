import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateTranscriberErrorMessageType } from '../../api/types/TranslateTranscriberErrorMessageType';

export const TranslateTranscriberErrorMessageType: core.serialization.Schema<
  TranslateTranscriberErrorMessageType.Raw,
  ElevenLabs.TranslateTranscriberErrorMessageType
> = translateTranscriberErrorMessageType;

export declare namespace TranslateTranscriberErrorMessageType {
  export type Raw = 'transcriber_error';
}
