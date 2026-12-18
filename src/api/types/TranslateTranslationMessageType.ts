import * as core from '../../core';

export const TranslateTranslationMessageType = {
  Translation: 'translation',
} as const;

export type TranslateTranslationMessageType =
  (typeof TranslateTranslationMessageType)[keyof typeof TranslateTranslationMessageType];

export const translateTranslationMessageType: core.serialization.Schema<
  any,
  TranslateTranslationMessageType
> = core.serialization.stringLiteral('translation');
