import { BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem } from '../resources/pronunciationDictionaries/types/BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem';

/**
 * List of pronunciation rules. Rule can be either:
    an alias rule: {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b', }
    or a phoneme rule: {'string_to_replace': 'a', 'type': 'phoneme', 'phoneme': 'b', 'alphabet': 'ipa' }
 */
export type BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRules =
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem[];
