import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  initialiseContextPronunciationDictionaryLocatorsItemRequest,
  initialiseContextPronunciationDictionaryLocatorsItemResponse,
} from '../../api/types/InitialiseContextPronunciationDictionaryLocatorsItem';

export const InitialiseContextPronunciationDictionaryLocatorsItem: core.serialization.Schema<
  InitialiseContextPronunciationDictionaryLocatorsItem.Raw,
  ElevenLabs.InitialiseContextPronunciationDictionaryLocatorsItem
> = initialiseContextPronunciationDictionaryLocatorsItemResponse;

export declare namespace InitialiseContextPronunciationDictionaryLocatorsItem {
  export interface Raw {
    pronunciation_dictionary_id: string;
    version_id: string;
  }
}
