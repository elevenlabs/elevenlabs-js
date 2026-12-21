import * as core from '../../core';
import { SafetyRule, safetyRule } from './SafetyRule';

/**
 * Safety evaluation of the agent. Prompt and first message is taken into account.
The unsafe reason is provided from the evaluation
 */
export interface SafetyEvaluation {
  isUnsafe?: boolean;
  llmReason?: string;
  safetyPromptVersion?: number;
  matchedRuleId?: SafetyRule[];
}
/**
 * zurg schema for the SafetyEvaluation model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const safetyEvaluation: core.serialization.Schema<any, SafetyEvaluation> =
  core.serialization.object({
    isUnsafe: core.serialization.property('is_unsafe', core.serialization.boolean().optional()),
    llmReason: core.serialization.property('llm_reason', core.serialization.string().optional()),
    safetyPromptVersion: core.serialization.property(
      'safety_prompt_version',
      core.serialization.number().optional(),
    ),
    matchedRuleId: core.serialization.property(
      'matched_rule_id',
      core.serialization.list(core.serialization.lazy(() => safetyRule)).optional(),
    ),
  });
export const safetyEvaluationResponse = safetyEvaluation;
export const safetyEvaluationRequest = safetyEvaluation;
