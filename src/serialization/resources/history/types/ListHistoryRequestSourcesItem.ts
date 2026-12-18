import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { listHistoryRequestSourcesItem } from '../../../../api/resources/history/types/ListHistoryRequestSourcesItem';

export const ListHistoryRequestSourcesItem: core.serialization.Schema<
  ListHistoryRequestSourcesItem.Raw,
  ElevenLabs.history.ListHistoryRequestSourcesItem
> = listHistoryRequestSourcesItem;

export declare namespace ListHistoryRequestSourcesItem {
  export type Raw = 'TTS' | 'STS' | 'Flows';
}
