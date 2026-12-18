import * as core from '../../../../core';

export const ConvertSpeechToTextRequestMultichannelOutputStyle = {
  Separate: 'separate',
  Combined: 'combined',
} as const;

export type ConvertSpeechToTextRequestMultichannelOutputStyle =
  (typeof ConvertSpeechToTextRequestMultichannelOutputStyle)[keyof typeof ConvertSpeechToTextRequestMultichannelOutputStyle];

export const convertSpeechToTextRequestMultichannelOutputStyle: core.serialization.Schema<
  any,
  ConvertSpeechToTextRequestMultichannelOutputStyle
> = core.serialization.enum_(['separate', 'combined']);
