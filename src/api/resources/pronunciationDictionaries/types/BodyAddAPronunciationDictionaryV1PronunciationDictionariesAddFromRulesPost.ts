import * as core from '../../../../core';
import {
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem,
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem,
} from './BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem';
import {
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostWorkspaceAccess,
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostWorkspaceAccess,
} from './BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostWorkspaceAccess';

export interface BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost {
  /** List of pronunciation rules. Rule can be either:
    an alias rule: {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b', }
    or a phoneme rule: {'string_to_replace': 'a', 'type': 'phoneme', 'phoneme': 'b', 'alphabet': 'ipa' } */
  rules: BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem[];
  /** The name of the pronunciation dictionary, used for identification only. */
  name: string;
  /** A description of the pronunciation dictionary, used for identification only. */
  description?: string;
  /** Should be one of 'admin', 'editor' or 'viewer'. If not provided, defaults to no access. */
  workspaceAccess?: BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostWorkspaceAccess;
}
/**
 * zurg schema for the BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost: core.serialization.Schema<
  any,
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost
> = core.serialization.object({
  rules: core.serialization.list(
    core.serialization.lazy(
      () => bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRulesItem,
    ),
  ),
  name: core.serialization.string(),
  description: core.serialization.string().optional(),
  workspaceAccess: core.serialization.property(
    'workspace_access',
    core.serialization
      .lazy(
        () =>
          bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostWorkspaceAccess,
      )
      .optional(),
  ),
});
export const bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostResponse =
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost;
export const bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostRequest =
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPost;
