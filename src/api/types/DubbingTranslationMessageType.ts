import * as core from '../../core';

export const DubbingTranslationMessageType = {
  Translation: 'translation',
} as const;

export type DubbingTranslationMessageType =
  (typeof DubbingTranslationMessageType)[keyof typeof DubbingTranslationMessageType];

export const dubbingTranslationMessageType: core.serialization.Schema<
  any,
  DubbingTranslationMessageType
> = core.serialization.stringLiteral('translation');
