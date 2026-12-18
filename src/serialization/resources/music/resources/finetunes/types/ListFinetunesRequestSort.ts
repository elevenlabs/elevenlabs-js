import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { listFinetunesRequestSort } from '../../../../../../api/resources/music/resources/finetunes/types/ListFinetunesRequestSort';

export const ListFinetunesRequestSort: core.serialization.Schema<
  ListFinetunesRequestSort.Raw,
  ElevenLabs.music.finetunes.ListFinetunesRequestSort
> = listFinetunesRequestSort;

export declare namespace ListFinetunesRequestSort {
  export type Raw = 'created_at' | 'name';
}
