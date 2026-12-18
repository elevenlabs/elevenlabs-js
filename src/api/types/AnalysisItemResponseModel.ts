import * as core from '../../core';
import {
  AnalysisItemResponseModelDefinition,
  analysisItemResponseModelDefinition,
} from './AnalysisItemResponseModelDefinition';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';

export interface AnalysisItemResponseModel {
  id: string;
  definition: AnalysisItemResponseModelDefinition;
  accessInfo: ResourceAccessInfo;
  createdAtUnixSecs: number;
  updatedAtUnixSecs: number;
  currentVersionId: string;
  legacySourceId?: string;
}
/**
 * zurg schema for the AnalysisItemResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const analysisItemResponseModel: core.serialization.Schema<any, AnalysisItemResponseModel> =
  core.serialization.object({
    id: core.serialization.string(),
    definition: core.serialization.lazy(() => analysisItemResponseModelDefinition),
    accessInfo: core.serialization.property(
      'access_info',
      core.serialization.lazy(() => resourceAccessInfo),
    ),
    createdAtUnixSecs: core.serialization.property(
      'created_at_unix_secs',
      core.serialization.number(),
    ),
    updatedAtUnixSecs: core.serialization.property(
      'updated_at_unix_secs',
      core.serialization.number(),
    ),
    currentVersionId: core.serialization.property(
      'current_version_id',
      core.serialization.string(),
    ),
    legacySourceId: core.serialization.property(
      'legacy_source_id',
      core.serialization.string().optional(),
    ),
  });
export const analysisItemResponseModelResponse = analysisItemResponseModel;
export const analysisItemResponseModelRequest = analysisItemResponseModel;
