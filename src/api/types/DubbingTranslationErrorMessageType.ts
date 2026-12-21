import * as core from '../../core';

export const DubbingTranslationErrorMessageType = {
  TranslationError: 'translation_error',
} as const;

export type DubbingTranslationErrorMessageType =
  (typeof DubbingTranslationErrorMessageType)[keyof typeof DubbingTranslationErrorMessageType];

export const dubbingTranslationErrorMessageType: core.serialization.Schema<
  any,
  DubbingTranslationErrorMessageType
> = core.serialization.stringLiteral('translation_error');
