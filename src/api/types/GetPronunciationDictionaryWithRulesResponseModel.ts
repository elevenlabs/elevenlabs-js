import * as core from '../../core';
import {
  GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource,
  getPronunciationDictionaryWithRulesResponseModelPermissionOnResource,
} from './GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource';
import {
  GetPronunciationDictionaryWithRulesResponseModelRulesItem,
  getPronunciationDictionaryWithRulesResponseModelRulesItem,
} from './GetPronunciationDictionaryWithRulesResponseModelRulesItem';

export interface GetPronunciationDictionaryWithRulesResponseModel {
  /** The ID of the pronunciation dictionary. */
  id: string;
  /** The ID of the latest version of the pronunciation dictionary. */
  latestVersionId: string;
  /** The number of rules in the latest version of the pronunciation dictionary. */
  latestVersionRulesNum: number;
  /** The name of the pronunciation dictionary. */
  name: string;
  /** The permission on the resource of the pronunciation dictionary. */
  permissionOnResource?: GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource;
  /** The user ID of the creator of the pronunciation dictionary. */
  createdBy: string;
  /** The creation time of the pronunciation dictionary in Unix timestamp. */
  creationTimeUnix: number;
  /** The archive time of the pronunciation dictionary in Unix timestamp. */
  archivedTimeUnix?: number;
  /** The description of the pronunciation dictionary. */
  description?: string;
  /** The rules in the latest version of the pronunciation dictionary. */
  rules: GetPronunciationDictionaryWithRulesResponseModelRulesItem[];
}
/**
 * zurg schema for the GetPronunciationDictionaryWithRulesResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getPronunciationDictionaryWithRulesResponseModel: core.serialization.Schema<
  any,
  GetPronunciationDictionaryWithRulesResponseModel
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
      .lazy(() => getPronunciationDictionaryWithRulesResponseModelPermissionOnResource)
      .optional(),
  ),
  createdBy: core.serialization.property('created_by', core.serialization.string()),
  creationTimeUnix: core.serialization.property('creation_time_unix', core.serialization.number()),
  archivedTimeUnix: core.serialization.property(
    'archived_time_unix',
    core.serialization.number().optional(),
  ),
  description: core.serialization.string().optional(),
  rules: core.serialization.list(
    core.serialization.lazy(() => getPronunciationDictionaryWithRulesResponseModelRulesItem),
  ),
});
export const getPronunciationDictionaryWithRulesResponseModelResponse =
  getPronunciationDictionaryWithRulesResponseModel;
export const getPronunciationDictionaryWithRulesResponseModelRequest =
  getPronunciationDictionaryWithRulesResponseModel;
