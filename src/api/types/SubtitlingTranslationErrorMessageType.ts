import * as core from '../../core';

export const SubtitlingTranslationErrorMessageType = {
  TranslationError: 'translation_error',
} as const;

export type SubtitlingTranslationErrorMessageType =
  (typeof SubtitlingTranslationErrorMessageType)[keyof typeof SubtitlingTranslationErrorMessageType];

export const subtitlingTranslationErrorMessageType: core.serialization.Schema<
  any,
  SubtitlingTranslationErrorMessageType
> = core.serialization.stringLiteral('translation_error');
