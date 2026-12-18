import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  attachedSystemEvaluationRefRequest,
  attachedSystemEvaluationRefResponse,
} from '../../api/types/AttachedSystemEvaluationRef';
import type { AnalysisScope } from './AnalysisScope';
import type { AttachedSystemEvaluationRefSource } from './AttachedSystemEvaluationRefSource';
import type { SystemEvaluationId } from './SystemEvaluationId';

export const AttachedSystemEvaluationRef: core.serialization.Schema<
  AttachedSystemEvaluationRef.Raw,
  ElevenLabs.AttachedSystemEvaluationRef
> = attachedSystemEvaluationRefResponse as unknown as core.serialization.Schema<
  AttachedSystemEvaluationRef.Raw,
  ElevenLabs.AttachedSystemEvaluationRef
>;

export declare namespace AttachedSystemEvaluationRef {
  export interface Raw {
    source: AttachedSystemEvaluationRefSource.Raw;
    analysis_item_id: SystemEvaluationId.Raw;
    scope?: AnalysisScope.Raw | null;
    weight?: number | null;
  }
}
