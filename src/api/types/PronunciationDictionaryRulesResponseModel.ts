import * as core from '../../core';

export interface PronunciationDictionaryRulesResponseModel {
  /** The ID of the pronunciation dictionary. */
  id: string;
  /** The version ID of the pronunciation dictionary. */
  versionId: string;
  /** The number of rules in the version of the pronunciation dictionary. */
  versionRulesNum: number;
}
/**
 * zurg schema for the PronunciationDictionaryRulesResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pronunciationDictionaryRulesResponseModel: core.serialization.Schema<
  any,
  PronunciationDictionaryRulesResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  versionId: core.serialization.property('version_id', core.serialization.string()),
  versionRulesNum: core.serialization.property('version_rules_num', core.serialization.number()),
});
export const pronunciationDictionaryRulesResponseModelResponse =
  pronunciationDictionaryRulesResponseModel;
export const pronunciationDictionaryRulesResponseModelRequest =
  pronunciationDictionaryRulesResponseModel;
