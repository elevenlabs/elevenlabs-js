import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateTranslationRequest,
  translateTranslationResponse,
} from '../../api/types/TranslateTranslation';
import type { TranslateTranslationMessageType } from './TranslateTranslationMessageType';

export const TranslateTranslation: core.serialization.Schema<
  TranslateTranslation.Raw,
  ElevenLabs.TranslateTranslation
> = translateTranslationResponse as unknown as core.serialization.Schema<
  TranslateTranslation.Raw,
  ElevenLabs.TranslateTranslation
>;

export declare namespace TranslateTranslation {
  export interface Raw {
    message_type: TranslateTranslationMessageType.Raw;
    text: string;
  }
}
