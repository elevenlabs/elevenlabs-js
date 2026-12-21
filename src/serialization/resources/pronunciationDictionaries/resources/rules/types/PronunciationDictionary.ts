import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  pronunciationDictionaryRequest,
  pronunciationDictionaryResponse,
} from '../../../../../../api/resources/pronunciationDictionaries/resources/rules/types/PronunciationDictionary';
import type { PronunciationDictionaryRule } from './PronunciationDictionaryRule';

export const PronunciationDictionary: core.serialization.Schema<
  PronunciationDictionary.Raw,
  ElevenLabs.pronunciationDictionaries.rules.PronunciationDictionary
> = pronunciationDictionaryResponse;

export declare namespace PronunciationDictionary {
  export interface Raw {
    rules: PronunciationDictionaryRule.Raw[];
  }
}
