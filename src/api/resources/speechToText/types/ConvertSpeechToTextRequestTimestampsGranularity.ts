import * as core from '../../../../core';

export const ConvertSpeechToTextRequestTimestampsGranularity = {
  None: 'none',
  Word: 'word',
  Character: 'character',
} as const;

export type ConvertSpeechToTextRequestTimestampsGranularity =
  (typeof ConvertSpeechToTextRequestTimestampsGranularity)[keyof typeof ConvertSpeechToTextRequestTimestampsGranularity];

export const convertSpeechToTextRequestTimestampsGranularity: core.serialization.Schema<
  any,
  ConvertSpeechToTextRequestTimestampsGranularity
> = core.serialization.enum_(['none', 'word', 'character']);
