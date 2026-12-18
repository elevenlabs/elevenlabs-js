import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { initializeConnectionMultiPronunciationDictionaryLocatorsItem } from '../../api/types/InitializeConnectionMultiPronunciationDictionaryLocatorsItem';
import type { InitializeConnectionMultiPronunciationDictionaryLocatorsItem } from './InitializeConnectionMultiPronunciationDictionaryLocatorsItem';

export const InitializeConnectionMultiPronunciationDictionaryLocators: core.serialization.Schema<
  InitializeConnectionMultiPronunciationDictionaryLocators.Raw,
  ElevenLabs.InitializeConnectionMultiPronunciationDictionaryLocators
> = core.serialization.list(
  core.serialization.lazy(() => initializeConnectionMultiPronunciationDictionaryLocatorsItem),
);

export declare namespace InitializeConnectionMultiPronunciationDictionaryLocators {
  export type Raw = InitializeConnectionMultiPronunciationDictionaryLocatorsItem.Raw[];
}
