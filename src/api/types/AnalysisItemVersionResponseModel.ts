import * as core from '../../core';
import {
  AnalysisItemVersionResponseModelDefinition,
  analysisItemVersionResponseModelDefinition,
} from './AnalysisItemVersionResponseModelDefinition';

export interface AnalysisItemVersionResponseModel {
  id: string;
  versionNumber: number;
  createdAtUnixSecs: number;
  definition: AnalysisItemVersionResponseModelDefinition;
}
/**
 * zurg schema for the AnalysisItemVersionResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const analysisItemVersionResponseModel: core.serialization.Schema<
  any,
  AnalysisItemVersionResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  versionNumber: core.serialization.property('version_number', core.serialization.number()),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  definition: core.serialization.lazy(() => analysisItemVersionResponseModelDefinition),
});
export const analysisItemVersionResponseModelResponse = analysisItemVersionResponseModel;
export const analysisItemVersionResponseModelRequest = analysisItemVersionResponseModel;
