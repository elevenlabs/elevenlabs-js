import * as core from '../../../../core';

export const ListHistoryRequestSourcesItem = {
  Tts: 'TTS',
  Sts: 'STS',
  Flows: 'Flows',
} as const;

export type ListHistoryRequestSourcesItem =
  (typeof ListHistoryRequestSourcesItem)[keyof typeof ListHistoryRequestSourcesItem];

export const listHistoryRequestSourcesItem: core.serialization.Schema<
  any,
  ListHistoryRequestSourcesItem
> = core.serialization.enum_(['TTS', 'STS', 'Flows']);
