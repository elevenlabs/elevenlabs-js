import * as core from '../../core';

export interface PronunciationDictionaryPhonemeRuleResponseModel {
  stringToReplace: string;
  /** Whether the rule matches case-sensitively. */
  caseSensitive?: boolean;
  /** Whether the rule only matches at word boundaries. */
  wordBoundaries?: boolean;
  phoneme: string;
  alphabet: string;
}
/**
 * zurg schema for the PronunciationDictionaryPhonemeRuleResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pronunciationDictionaryPhonemeRuleResponseModel: core.serialization.Schema<
  any,
  PronunciationDictionaryPhonemeRuleResponseModel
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
export const pronunciationDictionaryPhonemeRuleResponseModelResponse =
  pronunciationDictionaryPhonemeRuleResponseModel;
export const pronunciationDictionaryPhonemeRuleResponseModelRequest =
  pronunciationDictionaryPhonemeRuleResponseModel;
