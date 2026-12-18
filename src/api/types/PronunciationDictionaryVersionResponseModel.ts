import * as core from '../../core';
import {
  PronunciationDictionaryVersionResponseModelPermissionOnResource,
  pronunciationDictionaryVersionResponseModelPermissionOnResource,
} from './PronunciationDictionaryVersionResponseModelPermissionOnResource';

export interface PronunciationDictionaryVersionResponseModel {
  versionId: string;
  versionRulesNum: number;
  pronunciationDictionaryId: string;
  dictionaryName: string;
  versionName: string;
  permissionOnResource?: PronunciationDictionaryVersionResponseModelPermissionOnResource;
  createdBy: string;
  creationTimeUnix: number;
  archivedTimeUnix?: number;
}
/**
 * zurg schema for the PronunciationDictionaryVersionResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pronunciationDictionaryVersionResponseModel: core.serialization.Schema<
  any,
  PronunciationDictionaryVersionResponseModel
> = core.serialization.object({
  versionId: core.serialization.property('version_id', core.serialization.string()),
  versionRulesNum: core.serialization.property('version_rules_num', core.serialization.number()),
  pronunciationDictionaryId: core.serialization.property(
    'pronunciation_dictionary_id',
    core.serialization.string(),
  ),
  dictionaryName: core.serialization.property('dictionary_name', core.serialization.string()),
  versionName: core.serialization.property('version_name', core.serialization.string()),
  permissionOnResource: core.serialization.property(
    'permission_on_resource',
    core.serialization
      .lazy(() => pronunciationDictionaryVersionResponseModelPermissionOnResource)
      .optional(),
  ),
  createdBy: core.serialization.property('created_by', core.serialization.string()),
  creationTimeUnix: core.serialization.property('creation_time_unix', core.serialization.number()),
  archivedTimeUnix: core.serialization.property(
    'archived_time_unix',
    core.serialization.number().optional(),
  ),
});
export const pronunciationDictionaryVersionResponseModelResponse =
  pronunciationDictionaryVersionResponseModel;
export const pronunciationDictionaryVersionResponseModelRequest =
  pronunciationDictionaryVersionResponseModel;
