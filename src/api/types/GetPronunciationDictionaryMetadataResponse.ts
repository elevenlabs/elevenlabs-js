import * as core from '../../core';
import {
  GetPronunciationDictionaryMetadataResponsePermissionOnResource,
  getPronunciationDictionaryMetadataResponsePermissionOnResource,
} from './GetPronunciationDictionaryMetadataResponsePermissionOnResource';

export interface GetPronunciationDictionaryMetadataResponse {
  /** The ID of the pronunciation dictionary. */
  id: string;
  /** The ID of the latest version of the pronunciation dictionary. */
  latestVersionId: string;
  /** The number of rules in the latest version of the pronunciation dictionary. */
  latestVersionRulesNum: number;
  /** The name of the pronunciation dictionary. */
  name: string;
  /** The permission on the resource of the pronunciation dictionary. */
  permissionOnResource?: GetPronunciationDictionaryMetadataResponsePermissionOnResource;
  /** The user ID of the creator of the pronunciation dictionary. */
  createdBy: string;
  /** The creation time of the pronunciation dictionary in Unix timestamp. */
  creationTimeUnix: number;
  /** The archive time of the pronunciation dictionary in Unix timestamp. */
  archivedTimeUnix?: number;
  /** The description of the pronunciation dictionary. */
  description?: string;
}
/**
 * zurg schema for the GetPronunciationDictionaryMetadataResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getPronunciationDictionaryMetadataResponse: core.serialization.Schema<
  any,
  GetPronunciationDictionaryMetadataResponse
> = core.serialization.object({
  id: core.serialization.string(),
  latestVersionId: core.serialization.property('latest_version_id', core.serialization.string()),
  latestVersionRulesNum: core.serialization.property(
    'latest_version_rules_num',
    core.serialization.number(),
  ),
  name: core.serialization.string(),
  permissionOnResource: core.serialization.property(
    'permission_on_resource',
    core.serialization
      .lazy(() => getPronunciationDictionaryMetadataResponsePermissionOnResource)
      .optional(),
  ),
  createdBy: core.serialization.property('created_by', core.serialization.string()),
  creationTimeUnix: core.serialization.property('creation_time_unix', core.serialization.number()),
  archivedTimeUnix: core.serialization.property(
    'archived_time_unix',
    core.serialization.number().optional(),
  ),
  description: core.serialization.string().optional(),
});
export const getPronunciationDictionaryMetadataResponseResponse =
  getPronunciationDictionaryMetadataResponse;
export const getPronunciationDictionaryMetadataResponseRequest =
  getPronunciationDictionaryMetadataResponse;
