import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { translateTranslationMessageType } from '../../api/types/TranslateTranslationMessageType';

export const TranslateTranslationMessageType: core.serialization.Schema<
  TranslateTranslationMessageType.Raw,
  ElevenLabs.TranslateTranslationMessageType
> = translateTranslationMessageType;

export declare namespace TranslateTranslationMessageType {
  export type Raw = 'translation';
}
