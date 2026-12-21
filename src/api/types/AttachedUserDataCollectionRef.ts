import * as core from '../../core';
import {
  AttachedUserDataCollectionRefSource,
  attachedUserDataCollectionRefSource,
} from './AttachedUserDataCollectionRefSource';
import { AnalysisScope, analysisScope } from './AnalysisScope';

export interface AttachedUserDataCollectionRef {
  source: 'user';
  /** Id of the referenced user data-collection item. */
  analysisItemId: string;
  /** Pinned item version. 'latest' tracks the item's latest published version. */
  versionId?: string;
  scope?: AnalysisScope;
}
/**
 * zurg schema for the AttachedUserDataCollectionRef model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const attachedUserDataCollectionRef: core.serialization.Schema<
  any,
  AttachedUserDataCollectionRef
> = core.serialization.object({
  analysisItemId: core.serialization.property('analysis_item_id', core.serialization.string()),
  versionId: core.serialization.property('version_id', core.serialization.string().optional()),
  scope: core.serialization.lazy(() => analysisScope).optional(),
}) as unknown as core.serialization.Schema<any, AttachedUserDataCollectionRef>;
export const attachedUserDataCollectionRefResponse = attachedUserDataCollectionRef;
export const attachedUserDataCollectionRefRequest = attachedUserDataCollectionRef;
