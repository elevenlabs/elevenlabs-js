import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pydanticPronunciationDictionaryVersionLocatorRequest,
  pydanticPronunciationDictionaryVersionLocatorResponse,
} from '../../api/types/PydanticPronunciationDictionaryVersionLocator';

export const PydanticPronunciationDictionaryVersionLocator: core.serialization.Schema<
  PydanticPronunciationDictionaryVersionLocator.Raw,
  ElevenLabs.PydanticPronunciationDictionaryVersionLocator
> = pydanticPronunciationDictionaryVersionLocatorResponse;

export declare namespace PydanticPronunciationDictionaryVersionLocator {
  export interface Raw {
    pronunciation_dictionary_id: string;
    version_id: string | null;
  }
}
