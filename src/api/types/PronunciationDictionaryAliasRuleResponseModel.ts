import * as core from '../../core';

export interface PronunciationDictionaryAliasRuleResponseModel {
  stringToReplace: string;
  /** Whether the rule matches case-sensitively. */
  caseSensitive?: boolean;
  /** Whether the rule only matches at word boundaries. */
  wordBoundaries?: boolean;
  alias: string;
}
/**
 * zurg schema for the PronunciationDictionaryAliasRuleResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pronunciationDictionaryAliasRuleResponseModel: core.serialization.Schema<
  any,
  PronunciationDictionaryAliasRuleResponseModel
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
  alias: core.serialization.string(),
});
export const pronunciationDictionaryAliasRuleResponseModelResponse =
  pronunciationDictionaryAliasRuleResponseModel;
export const pronunciationDictionaryAliasRuleResponseModelRequest =
  pronunciationDictionaryAliasRuleResponseModel;
