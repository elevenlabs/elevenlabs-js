import * as core from '../../core';
import { GuardrailType, guardrailType } from './GuardrailType';
import { GuardrailExecutionMode, guardrailExecutionMode } from './GuardrailExecutionMode';
import {
  TriggeredGuardrailCommonModelGuardrailDetails,
  triggeredGuardrailCommonModelGuardrailDetails,
} from './TriggeredGuardrailCommonModelGuardrailDetails';

export interface TriggeredGuardrailCommonModel {
  guardrailType: GuardrailType;
  guardrailName?: string;
  /** `blocking` if the agent's response waited for the guardrail, `streaming` if the guardrail ran while the response was sent. */
  executionMode?: GuardrailExecutionMode;
  /** Why the guardrail triggered: the LLM's rationale for custom guardrails, or the score and threshold for moderation and content guardrails. */
  guardrailDetails?: TriggeredGuardrailCommonModelGuardrailDetails;
}
/**
 * zurg schema for the TriggeredGuardrailCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const triggeredGuardrailCommonModel: core.serialization.Schema<
  any,
  TriggeredGuardrailCommonModel
> = core.serialization.object({
  guardrailType: core.serialization.property(
    'guardrail_type',
    core.serialization.lazy(() => guardrailType),
  ),
  guardrailName: core.serialization.property(
    'guardrail_name',
    core.serialization.string().optional(),
  ),
  executionMode: core.serialization.property(
    'execution_mode',
    core.serialization.lazy(() => guardrailExecutionMode).optional(),
  ),
  guardrailDetails: core.serialization.property(
    'guardrail_details',
    core.serialization.lazy(() => triggeredGuardrailCommonModelGuardrailDetails).optional(),
  ),
});
export const triggeredGuardrailCommonModelResponse = triggeredGuardrailCommonModel;
export const triggeredGuardrailCommonModelRequest = triggeredGuardrailCommonModel;
