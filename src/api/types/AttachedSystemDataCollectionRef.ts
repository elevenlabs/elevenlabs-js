import * as core from '../../core';
import {
  AttachedSystemDataCollectionRefSource,
  attachedSystemDataCollectionRefSource,
} from './AttachedSystemDataCollectionRefSource';
import { SystemDataCollectionId, systemDataCollectionId } from './SystemDataCollectionId';
import { AnalysisScope, analysisScope } from './AnalysisScope';

export interface AttachedSystemDataCollectionRef {
  source: 'system';
  analysisItemId: SystemDataCollectionId;
  scope?: AnalysisScope;
}
/**
 * zurg schema for the AttachedSystemDataCollectionRef model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const attachedSystemDataCollectionRef: core.serialization.Schema<
  any,
  AttachedSystemDataCollectionRef
> = core.serialization.object({
  analysisItemId: core.serialization.property(
    'analysis_item_id',
    core.serialization.lazy(() => systemDataCollectionId),
  ),
  scope: core.serialization.lazy(() => analysisScope).optional(),
}) as unknown as core.serialization.Schema<any, AttachedSystemDataCollectionRef>;
export const attachedSystemDataCollectionRefResponse = attachedSystemDataCollectionRef;
export const attachedSystemDataCollectionRefRequest = attachedSystemDataCollectionRef;
