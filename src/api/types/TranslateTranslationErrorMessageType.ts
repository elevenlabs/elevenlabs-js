import * as core from '../../core';

export const TranslateTranslationErrorMessageType = {
  TranslationError: 'translation_error',
} as const;

export type TranslateTranslationErrorMessageType =
  (typeof TranslateTranslationErrorMessageType)[keyof typeof TranslateTranslationErrorMessageType];

export const translateTranslationErrorMessageType: core.serialization.Schema<
  any,
  TranslateTranslationErrorMessageType
> = core.serialization.stringLiteral('translation_error');
