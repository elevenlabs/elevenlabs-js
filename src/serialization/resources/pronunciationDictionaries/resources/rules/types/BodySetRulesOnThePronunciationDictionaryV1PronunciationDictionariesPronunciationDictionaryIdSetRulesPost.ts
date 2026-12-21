import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  dictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRequest,
  dictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostResponse,
} from '../../../../../../api/resources/pronunciationDictionaries/resources/rules/types/BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost';
import type { BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem } from './BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem';

export const BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost: core.serialization.Schema<
  BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost.Raw,
  ElevenLabs.pronunciationDictionaries.rules.BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost
> = dictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostResponse;

export declare namespace BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPost {
  export interface Raw {
    rules: BodySetRulesOnThePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdSetRulesPostRulesItem.Raw[];
  }
}
