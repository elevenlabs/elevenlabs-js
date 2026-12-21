import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  safetyEvaluationRequest,
  safetyEvaluationResponse,
} from '../../api/types/SafetyEvaluation';
import type { SafetyRule } from './SafetyRule';

export const SafetyEvaluation: core.serialization.Schema<
  SafetyEvaluation.Raw,
  ElevenLabs.SafetyEvaluation
> = safetyEvaluationResponse;

export declare namespace SafetyEvaluation {
  export interface Raw {
    is_unsafe?: boolean | null;
    llm_reason?: string | null;
    safety_prompt_version?: number | null;
    matched_rule_id?: SafetyRule.Raw[] | null;
  }
}
