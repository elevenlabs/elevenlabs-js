import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { listHistoryRequestSortDirection } from '../../../../api/resources/history/types/ListHistoryRequestSortDirection';

export const ListHistoryRequestSortDirection: core.serialization.Schema<
  ListHistoryRequestSortDirection.Raw,
  ElevenLabs.history.ListHistoryRequestSortDirection
> = listHistoryRequestSortDirection;

export declare namespace ListHistoryRequestSortDirection {
  export type Raw = 'asc' | 'desc';
}
