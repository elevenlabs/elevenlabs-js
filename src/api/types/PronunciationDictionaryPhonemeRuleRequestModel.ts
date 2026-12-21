import * as core from '../../core';

export interface PronunciationDictionaryPhonemeRuleRequestModel {
  /** The string to replace. Must be a non-empty string. */
  stringToReplace: string;
  /** Whether the rule should match case-sensitively. */
  caseSensitive?: boolean;
  /** Whether the rule should only match at word boundaries. */
  wordBoundaries?: boolean;
  /** The phoneme rule. */
  phoneme: string;
  /** The alphabet to use with the phoneme rule. */
  alphabet: string;
}
/**
 * zurg schema for the PronunciationDictionaryPhonemeRuleRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pronunciationDictionaryPhonemeRuleRequestModel: core.serialization.Schema<
  any,
  PronunciationDictionaryPhonemeRuleRequestModel
> = core.serialization.object({
  stringToReplace: core.serialization.property('string_to_replace', core.serialization.string()),
  caseSensitive: core.serialization.property(
    'case_sensitive',
    core.serialization.boolean().optional(),
  ),
  wordBoundaries: core.serialization.property(
    'word_boundaries',
    core.serialization.boolean().optional(),
  ),
  phoneme: core.serialization.string(),
  alphabet: core.serialization.string(),
});
export const pronunciationDictionaryPhonemeRuleRequestModelResponse =
  pronunciationDictionaryPhonemeRuleRequestModel;
export const pronunciationDictionaryPhonemeRuleRequestModelRequest =
  pronunciationDictionaryPhonemeRuleRequestModel;
