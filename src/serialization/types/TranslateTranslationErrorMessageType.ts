import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateTranslationErrorMessageType } from '../../api/types/TranslateTranslationErrorMessageType';

export const TranslateTranslationErrorMessageType: core.serialization.Schema<
  TranslateTranslationErrorMessageType.Raw,
  ElevenLabs.TranslateTranslationErrorMessageType
> = translateTranslationErrorMessageType;

export declare namespace TranslateTranslationErrorMessageType {
  export type Raw = 'translation_error';
}
