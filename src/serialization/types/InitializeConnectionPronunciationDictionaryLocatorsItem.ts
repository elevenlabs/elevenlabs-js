import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  initializeConnectionPronunciationDictionaryLocatorsItemRequest,
  initializeConnectionPronunciationDictionaryLocatorsItemResponse,
} from '../../api/types/InitializeConnectionPronunciationDictionaryLocatorsItem';

export const InitializeConnectionPronunciationDictionaryLocatorsItem: core.serialization.Schema<
  InitializeConnectionPronunciationDictionaryLocatorsItem.Raw,
  ElevenLabs.InitializeConnectionPronunciationDictionaryLocatorsItem
> = initializeConnectionPronunciationDictionaryLocatorsItemResponse;

export declare namespace InitializeConnectionPronunciationDictionaryLocatorsItem {
  export interface Raw {
    pronunciation_dictionary_id: string;
    version_id: string;
  }
}
