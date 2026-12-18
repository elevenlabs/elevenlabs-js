import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  textToDialogueClientMessagePronunciationDictionaryLocatorsItemRequest,
  textToDialogueClientMessagePronunciationDictionaryLocatorsItemResponse,
} from '../../api/types/TextToDialogueClientMessagePronunciationDictionaryLocatorsItem';

export const TextToDialogueClientMessagePronunciationDictionaryLocatorsItem: core.serialization.Schema<
  TextToDialogueClientMessagePronunciationDictionaryLocatorsItem.Raw,
  ElevenLabs.TextToDialogueClientMessagePronunciationDictionaryLocatorsItem
> = textToDialogueClientMessagePronunciationDictionaryLocatorsItemResponse;

export declare namespace TextToDialogueClientMessagePronunciationDictionaryLocatorsItem {
  export interface Raw {
    pronunciation_dictionary_id: string;
    version_id: string;
  }
}
