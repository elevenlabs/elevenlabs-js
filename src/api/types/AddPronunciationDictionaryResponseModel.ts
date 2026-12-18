import * as core from '../../core';
import {
  AddPronunciationDictionaryResponseModelPermissionOnResource,
  addPronunciationDictionaryResponseModelPermissionOnResource,
} from './AddPronunciationDictionaryResponseModelPermissionOnResource';

export interface AddPronunciationDictionaryResponseModel {
  /** The ID of the created pronunciation dictionary. */
  id: string;
  /** The name of the created pronunciation dictionary. */
  name: string;
  /** The user ID of the creator of the pronunciation dictionary. */
  createdBy: string;
  /** The creation time of the pronunciation dictionary in Unix timestamp. */
  creationTimeUnix: number;
  /** The ID of the created pronunciation dictionary version. */
  versionId: string;
  /** The number of rules in the version of the pronunciation dictionary. */
  versionRulesNum: number;
  /** The description of the pronunciation dictionary. */
  description?: string;
  /** The permission on the resource of the pronunciation dictionary. */
  permissionOnResource?: AddPronunciationDictionaryResponseModelPermissionOnResource;
}
/**
 * zurg schema for the AddPronunciationDictionaryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addPronunciationDictionaryResponseModel: core.serialization.Schema<
  any,
  AddPronunciationDictionaryResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string(),
  createdBy: core.serialization.property('created_by', core.serialization.string()),
  creationTimeUnix: core.serialization.property('creation_time_unix', core.serialization.number()),
  versionId: core.serialization.property('version_id', core.serialization.string()),
  versionRulesNum: core.serialization.property('version_rules_num', core.serialization.number()),
  description: core.serialization.string().optional(),
  permissionOnResource: core.serialization.property(
    'permission_on_resource',
    core.serialization
      .lazy(() => addPronunciationDictionaryResponseModelPermissionOnResource)
      .optional(),
  ),
});
export const addPronunciationDictionaryResponseModelResponse =
  addPronunciationDictionaryResponseModel;
export const addPronunciationDictionaryResponseModelRequest =
  addPronunciationDictionaryResponseModel;
