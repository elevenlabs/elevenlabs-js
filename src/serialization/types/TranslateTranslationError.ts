import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translateTranslationErrorRequest,
  translateTranslationErrorResponse,
} from '../../api/types/TranslateTranslationError';
import type { TranslateTranslationErrorMessageType } from './TranslateTranslationErrorMessageType';

export const TranslateTranslationError: core.serialization.Schema<
  TranslateTranslationError.Raw,
  ElevenLabs.TranslateTranslationError
> = translateTranslationErrorResponse as unknown as core.serialization.Schema<
  TranslateTranslationError.Raw,
  ElevenLabs.TranslateTranslationError
>;

export declare namespace TranslateTranslationError {
  export interface Raw {
    message_type: TranslateTranslationErrorMessageType.Raw;
    error: string;
  }
}
