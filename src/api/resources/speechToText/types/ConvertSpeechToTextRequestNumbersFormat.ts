import * as core from '../../../../core';

export const ConvertSpeechToTextRequestNumbersFormat = {
  Digits: 'digits',
  Words: 'words',
} as const;

export type ConvertSpeechToTextRequestNumbersFormat =
  (typeof ConvertSpeechToTextRequestNumbersFormat)[keyof typeof ConvertSpeechToTextRequestNumbersFormat];

export const convertSpeechToTextRequestNumbersFormat: core.serialization.Schema<
  any,
  ConvertSpeechToTextRequestNumbersFormat
> = core.serialization.enum_(['digits', 'words']);
