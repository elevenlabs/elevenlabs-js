import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { textToDialogueClientMessagePronunciationDictionaryLocatorsItem } from '../../api/types/TextToDialogueClientMessagePronunciationDictionaryLocatorsItem';
import type { TextToDialogueClientMessagePronunciationDictionaryLocatorsItem } from './TextToDialogueClientMessagePronunciationDictionaryLocatorsItem';

export const TextToDialogueClientMessagePronunciationDictionaryLocators: core.serialization.Schema<
  TextToDialogueClientMessagePronunciationDictionaryLocators.Raw,
  ElevenLabs.TextToDialogueClientMessagePronunciationDictionaryLocators
> = core.serialization.list(
  core.serialization.lazy(() => textToDialogueClientMessagePronunciationDictionaryLocatorsItem),
);

export declare namespace TextToDialogueClientMessagePronunciationDictionaryLocators {
  export type Raw = TextToDialogueClientMessagePronunciationDictionaryLocatorsItem.Raw[];
}
