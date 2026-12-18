import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { initializeConnectionPronunciationDictionaryLocatorsItem } from '../../api/types/InitializeConnectionPronunciationDictionaryLocatorsItem';
import type { InitializeConnectionPronunciationDictionaryLocatorsItem } from './InitializeConnectionPronunciationDictionaryLocatorsItem';

export const InitializeConnectionPronunciationDictionaryLocators: core.serialization.Schema<
  InitializeConnectionPronunciationDictionaryLocators.Raw,
  ElevenLabs.InitializeConnectionPronunciationDictionaryLocators
> = core.serialization.list(
  core.serialization.lazy(() => initializeConnectionPronunciationDictionaryLocatorsItem),
);

export declare namespace InitializeConnectionPronunciationDictionaryLocators {
  export type Raw = InitializeConnectionPronunciationDictionaryLocatorsItem.Raw[];
}
