import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  textToDialogueMultiClientMessagePronunciationDictionaryLocatorsItemRequest,
  textToDialogueMultiClientMessagePronunciationDictionaryLocatorsItemResponse,
} from '../../api/types/TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem';

export const TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem: core.serialization.Schema<
  TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem.Raw,
  ElevenLabs.TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem
> = textToDialogueMultiClientMessagePronunciationDictionaryLocatorsItemResponse;

export declare namespace TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem {
  export interface Raw {
    pronunciation_dictionary_id: string;
    version_id: string;
  }
}
