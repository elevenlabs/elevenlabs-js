import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { textToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem } from '../../api/types/TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem';
import type { TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem } from './TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem';

export const TextToDialogueMultiClientMessagePronunciationDictionaryLocators: core.serialization.Schema<
  TextToDialogueMultiClientMessagePronunciationDictionaryLocators.Raw,
  ElevenLabs.TextToDialogueMultiClientMessagePronunciationDictionaryLocators
> = core.serialization.list(
  core.serialization.lazy(
    () => textToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem,
  ),
);

export declare namespace TextToDialogueMultiClientMessagePronunciationDictionaryLocators {
  export type Raw = TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem.Raw[];
}
