import * as core from '../../core';
import {
  AttachedUserEvaluationRefSource,
  attachedUserEvaluationRefSource,
} from './AttachedUserEvaluationRefSource';
import { AnalysisScope, analysisScope } from './AnalysisScope';

export interface AttachedUserEvaluationRef {
  source: 'user';
  /** Id of the referenced user evaluation item. */
  analysisItemId: string;
  /** Primary item version whose result feeds scoring. 'latest' tracks the item's latest published version. */
  versionId?: string;
  /** Extra item versions to also run for comparison (A/B). These are executed and stored but excluded from scoring; the primary version_id is the one that scores. */
  additionalVersionIds?: string[];
  scope?: AnalysisScope;
  /** Optional relative weight for aggregate scoring. */
  weight?: number;
}
/**
 * zurg schema for the AttachedUserEvaluationRef model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const attachedUserEvaluationRef: core.serialization.Schema<any, AttachedUserEvaluationRef> =
  core.serialization.object({
    analysisItemId: core.serialization.property('analysis_item_id', core.serialization.string()),
    versionId: core.serialization.property('version_id', core.serialization.string().optional()),
    additionalVersionIds: core.serialization.property(
      'additional_version_ids',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    scope: core.serialization.lazy(() => analysisScope).optional(),
    weight: core.serialization.number().optional(),
  }) as unknown as core.serialization.Schema<any, AttachedUserEvaluationRef>;
export const attachedUserEvaluationRefResponse = attachedUserEvaluationRef;
export const attachedUserEvaluationRefRequest = attachedUserEvaluationRef;
