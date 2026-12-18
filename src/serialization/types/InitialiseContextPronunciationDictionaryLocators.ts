import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { initialiseContextPronunciationDictionaryLocatorsItem } from '../../api/types/InitialiseContextPronunciationDictionaryLocatorsItem';
import type { InitialiseContextPronunciationDictionaryLocatorsItem } from './InitialiseContextPronunciationDictionaryLocatorsItem';

export const InitialiseContextPronunciationDictionaryLocators: core.serialization.Schema<
  InitialiseContextPronunciationDictionaryLocators.Raw,
  ElevenLabs.InitialiseContextPronunciationDictionaryLocators
> = core.serialization.list(
  core.serialization.lazy(() => initialiseContextPronunciationDictionaryLocatorsItem),
);

export declare namespace InitialiseContextPronunciationDictionaryLocators {
  export type Raw = InitialiseContextPronunciationDictionaryLocatorsItem.Raw[];
}
