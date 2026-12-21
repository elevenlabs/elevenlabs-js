import * as core from '../../../../core';
import {
  AddPronunciationDictionaryRequestWorkspaceAccess,
  addPronunciationDictionaryRequestWorkspaceAccess,
} from './AddPronunciationDictionaryRequestWorkspaceAccess';

export interface BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost {
  /** The name of the pronunciation dictionary, used for identification only. */
  name: string;
  /** A lexicon .pls file which we will use to initialize the project with. */
  file?: core.file.Uploadable;
  /** A description of the pronunciation dictionary, used for identification only. */
  description?: string;
  /** Should be one of 'admin', 'editor' or 'viewer'. If not provided, defaults to no access. */
  workspaceAccess?: AddPronunciationDictionaryRequestWorkspaceAccess;
}
/**
 * zurg schema for the BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost: core.serialization.Schema<
  any,
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost
> = core.serialization.object({
  name: core.serialization.string(),
  file: (
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >
  ).optional(),
  description: core.serialization.string().optional(),
  workspaceAccess: core.serialization.property(
    'workspace_access',
    core.serialization.lazy(() => addPronunciationDictionaryRequestWorkspaceAccess).optional(),
  ),
});
export const bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostResponse =
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost;
export const bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePostRequest =
  bodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromFilePost;
