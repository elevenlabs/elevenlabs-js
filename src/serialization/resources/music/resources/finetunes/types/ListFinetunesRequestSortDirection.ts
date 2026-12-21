import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { listFinetunesRequestSortDirection } from '../../../../../../api/resources/music/resources/finetunes/types/ListFinetunesRequestSortDirection';

export const ListFinetunesRequestSortDirection: core.serialization.Schema<
  ListFinetunesRequestSortDirection.Raw,
  ElevenLabs.music.finetunes.ListFinetunesRequestSortDirection
> = listFinetunesRequestSortDirection;

export declare namespace ListFinetunesRequestSortDirection {
  export type Raw = 'asc' | 'desc';
}
