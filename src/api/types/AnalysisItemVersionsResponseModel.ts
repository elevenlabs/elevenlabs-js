import * as core from '../../core';
import {
  AnalysisItemVersionResponseModel,
  analysisItemVersionResponseModel,
} from './AnalysisItemVersionResponseModel';

/**
 * Published versions, newest first; current_version_id is the main that unpinned refs resolve to.
 */
export interface AnalysisItemVersionsResponseModel {
  versions: AnalysisItemVersionResponseModel[];
  currentVersionId: string;
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the AnalysisItemVersionsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const analysisItemVersionsResponseModel: core.serialization.Schema<
  any,
  AnalysisItemVersionsResponseModel
> = core.serialization.object({
  versions: core.serialization.list(
    core.serialization.lazy(() => analysisItemVersionResponseModel),
  ),
  currentVersionId: core.serialization.property('current_version_id', core.serialization.string()),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const analysisItemVersionsResponseModelResponse = analysisItemVersionsResponseModel;
export const analysisItemVersionsResponseModelRequest = analysisItemVersionsResponseModel;
