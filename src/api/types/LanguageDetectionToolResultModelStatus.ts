import * as core from '../../core';

export const LanguageDetectionToolResultModelStatus = {
  Success: 'success',
} as const;

export type LanguageDetectionToolResultModelStatus =
  (typeof LanguageDetectionToolResultModelStatus)[keyof typeof LanguageDetectionToolResultModelStatus];

export const languageDetectionToolResultModelStatus: core.serialization.Schema<
  any,
  LanguageDetectionToolResultModelStatus
> = core.serialization.stringLiteral('success');
