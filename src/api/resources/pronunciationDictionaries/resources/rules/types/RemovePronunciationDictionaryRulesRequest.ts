import * as core from '../../../../../../core';

export interface RemovePronunciationDictionaryRulesRequest {
  /** List of strings to remove from the pronunciation dictionary. */
  ruleStrings: string[];
}
/**
 * zurg schema for the RemovePronunciationDictionaryRulesRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const removePronunciationDictionaryRulesRequest: core.serialization.Schema<
  any,
  RemovePronunciationDictionaryRulesRequest
> = core.serialization.object({
  ruleStrings: core.serialization.property(
    'rule_strings',
    core.serialization.list(core.serialization.string()),
  ),
});
export const removePronunciationDictionaryRulesRequestResponse =
  removePronunciationDictionaryRulesRequest;
export const removePronunciationDictionaryRulesRequestRequest =
  removePronunciationDictionaryRulesRequest;
