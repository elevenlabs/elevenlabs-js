import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { listPronunciationDictionariesRequestSort } from '../../../../api/resources/pronunciationDictionaries/types/ListPronunciationDictionariesRequestSort';

export const ListPronunciationDictionariesRequestSort: core.serialization.Schema<
  ListPronunciationDictionariesRequestSort.Raw,
  ElevenLabs.pronunciationDictionaries.ListPronunciationDictionariesRequestSort
> = listPronunciationDictionariesRequestSort;

export declare namespace ListPronunciationDictionariesRequestSort {
  export type Raw = 'creation_time_unix' | 'name';
}
