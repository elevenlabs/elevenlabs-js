import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  initializeConnectionMultiPronunciationDictionaryLocatorsItemRequest,
  initializeConnectionMultiPronunciationDictionaryLocatorsItemResponse,
} from '../../api/types/InitializeConnectionMultiPronunciationDictionaryLocatorsItem';

export const InitializeConnectionMultiPronunciationDictionaryLocatorsItem: core.serialization.Schema<
  InitializeConnectionMultiPronunciationDictionaryLocatorsItem.Raw,
  ElevenLabs.InitializeConnectionMultiPronunciationDictionaryLocatorsItem
> = initializeConnectionMultiPronunciationDictionaryLocatorsItemResponse;

export declare namespace InitializeConnectionMultiPronunciationDictionaryLocatorsItem {
  export interface Raw {
    pronunciation_dictionary_id: string;
    version_id: string;
  }
}
