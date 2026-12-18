import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { systemEvaluationId } from '../../api/types/SystemEvaluationId';

export const SystemEvaluationId: core.serialization.Schema<
  SystemEvaluationId.Raw,
  ElevenLabs.SystemEvaluationId
> = systemEvaluationId;

export declare namespace SystemEvaluationId {
  export type Raw = '__system_eval_criteria_sentiment' | '__system_eval_criteria_frustration';
}
