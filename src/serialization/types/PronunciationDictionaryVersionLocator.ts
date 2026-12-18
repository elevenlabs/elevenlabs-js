import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pronunciationDictionaryVersionLocatorRequest,
  pronunciationDictionaryVersionLocatorResponse,
} from '../../api/types/PronunciationDictionaryVersionLocator';

export const PronunciationDictionaryVersionLocator: core.serialization.Schema<
  PronunciationDictionaryVersionLocator.Raw,
  ElevenLabs.PronunciationDictionaryVersionLocator
> = pronunciationDictionaryVersionLocatorResponse;

export declare namespace PronunciationDictionaryVersionLocator {
  export interface Raw {
    pronunciation_dictionary_id: string;
    version_id?: string | null;
  }
}
