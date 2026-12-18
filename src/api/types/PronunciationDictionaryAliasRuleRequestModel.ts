import * as core from '../../core';

export interface PronunciationDictionaryAliasRuleRequestModel {
  /** The string to replace. Must be a non-empty string. */
  stringToReplace: string;
  /** Whether the rule should match case-sensitively. */
  caseSensitive?: boolean;
  /** Whether the rule should only match at word boundaries. */
  wordBoundaries?: boolean;
  /** The alias for the string to be replaced. */
  alias: string;
}
/**
 * zurg schema for the PronunciationDictionaryAliasRuleRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pronunciationDictionaryAliasRuleRequestModel: core.serialization.Schema<
  any,
  PronunciationDictionaryAliasRuleRequestModel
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
export const pronunciationDictionaryAliasRuleRequestModelResponse =
  pronunciationDictionaryAliasRuleRequestModel;
export const pronunciationDictionaryAliasRuleRequestModelRequest =
  pronunciationDictionaryAliasRuleRequestModel;
