import * as core from '../../../../../../core';
import {
  PronunciationDictionaryRule,
  pronunciationDictionaryRule,
} from './PronunciationDictionaryRule';

export interface PronunciationDictionary {
  /** List of pronunciation rules. Rule can be either:
    an alias rule: {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b', }
    or a phoneme rule: {'string_to_replace': 'a', 'type': 'phoneme', 'phoneme': 'b', 'alphabet': 'ipa' } */
  rules: PronunciationDictionaryRule[];
}
/**
 * zurg schema for the PronunciationDictionary model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pronunciationDictionary: core.serialization.Schema<any, PronunciationDictionary> =
  core.serialization.object({
    rules: core.serialization.list(core.serialization.lazy(() => pronunciationDictionaryRule)),
  });
export const pronunciationDictionaryResponse = pronunciationDictionary;
export const pronunciationDictionaryRequest = pronunciationDictionary;
