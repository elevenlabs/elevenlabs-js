import * as core from '../../core';
import { PromptEvaluationCriteria, promptEvaluationCriteria } from './PromptEvaluationCriteria';

/**
 * Settings to evaluate an agent's performance.
Agents are evaluated against a set of criteria, with success being defined as meeting some combination of those criteria.
 */
export interface EvaluationSettingsInput {
  /** Individual criteria that the agent should be evaluated against. Each criterion is stored as an analysis item attached to the agent (see analysis_items). */
  criteria?: PromptEvaluationCriteria[];
}
/**
 * zurg schema for the EvaluationSettingsInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const evaluationSettingsInput: core.serialization.Schema<any, EvaluationSettingsInput> =
  core.serialization.object({
    criteria: core.serialization
      .list(core.serialization.lazy(() => promptEvaluationCriteria))
      .optional(),
  });
export const evaluationSettingsInputResponse = evaluationSettingsInput;
export const evaluationSettingsInputRequest = evaluationSettingsInput;
