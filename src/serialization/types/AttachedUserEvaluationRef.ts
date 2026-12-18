import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  attachedUserEvaluationRefRequest,
  attachedUserEvaluationRefResponse,
} from '../../api/types/AttachedUserEvaluationRef';
import type { AnalysisScope } from './AnalysisScope';
import type { AttachedUserEvaluationRefSource } from './AttachedUserEvaluationRefSource';

export const AttachedUserEvaluationRef: core.serialization.Schema<
  AttachedUserEvaluationRef.Raw,
  ElevenLabs.AttachedUserEvaluationRef
> = attachedUserEvaluationRefResponse as unknown as core.serialization.Schema<
  AttachedUserEvaluationRef.Raw,
  ElevenLabs.AttachedUserEvaluationRef
>;

export declare namespace AttachedUserEvaluationRef {
  export interface Raw {
    source: AttachedUserEvaluationRefSource.Raw;
    analysis_item_id: string;
    version_id?: string | null;
    additional_version_ids?: string[] | null;
    scope?: AnalysisScope.Raw | null;
    weight?: number | null;
  }
}
