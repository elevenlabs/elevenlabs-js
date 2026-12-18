import * as core from '../../core';
import {
  AttachedSystemEvaluationRefSource,
  attachedSystemEvaluationRefSource,
} from './AttachedSystemEvaluationRefSource';
import { SystemEvaluationId, systemEvaluationId } from './SystemEvaluationId';
import { AnalysisScope, analysisScope } from './AnalysisScope';

export interface AttachedSystemEvaluationRef {
  source: 'system';
  analysisItemId: SystemEvaluationId;
  scope?: AnalysisScope;
  /** Optional relative weight for aggregate scoring. */
  weight?: number;
}
/**
 * zurg schema for the AttachedSystemEvaluationRef model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const attachedSystemEvaluationRef: core.serialization.Schema<
  any,
  AttachedSystemEvaluationRef
> = core.serialization.object({
  analysisItemId: core.serialization.property(
    'analysis_item_id',
    core.serialization.lazy(() => systemEvaluationId),
  ),
  scope: core.serialization.lazy(() => analysisScope).optional(),
  weight: core.serialization.number().optional(),
}) as unknown as core.serialization.Schema<any, AttachedSystemEvaluationRef>;
export const attachedSystemEvaluationRefResponse = attachedSystemEvaluationRef;
export const attachedSystemEvaluationRefRequest = attachedSystemEvaluationRef;
