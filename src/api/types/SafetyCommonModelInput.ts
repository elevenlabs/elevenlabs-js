import * as core from '../../core';
import { SafetyEvaluation, safetyEvaluation } from './SafetyEvaluation';

/**
 * Safety object that has the information of safety evaluations based on used voice.
 */
export interface SafetyCommonModelInput {
  /** Safety evaluation of the agent. Prompt and first message is taken into account.
The unsafe reason is provided from the evaluation */
  ivc?: SafetyEvaluation;
  /** Safety evaluation of the agent. Prompt and first message is taken into account.
The unsafe reason is provided from the evaluation */
  nonIvc?: SafetyEvaluation;
}
/**
 * zurg schema for the SafetyCommonModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const safetyCommonModelInput: core.serialization.Schema<any, SafetyCommonModelInput> =
  core.serialization.object({
    ivc: core.serialization.lazy(() => safetyEvaluation).optional(),
    nonIvc: core.serialization.property(
      'non_ivc',
      core.serialization.lazy(() => safetyEvaluation).optional(),
    ),
  });
export const safetyCommonModelInputResponse = safetyCommonModelInput;
export const safetyCommonModelInputRequest = safetyCommonModelInput;
