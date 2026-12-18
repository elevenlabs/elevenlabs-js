import * as core from '../../../../core';

export const ListHistoryRequestSource = {
  Tts: 'TTS',
  Sts: 'STS',
  Flows: 'Flows',
} as const;

export type ListHistoryRequestSource =
  (typeof ListHistoryRequestSource)[keyof typeof ListHistoryRequestSource];

export const listHistoryRequestSource: core.serialization.Schema<any, ListHistoryRequestSource> =
  core.serialization.enum_(['TTS', 'STS', 'Flows']);
