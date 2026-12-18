import * as core from '../../core';
import { GuardrailExecutionMode, guardrailExecutionMode } from './GuardrailExecutionMode';
import { ModerationConfig, moderationConfig } from './ModerationConfig';

export interface ModerationGuardrailInput {
  executionMode?: GuardrailExecutionMode;
  config?: ModerationConfig;
}
/**
 * zurg schema for the ModerationGuardrailInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const moderationGuardrailInput: core.serialization.Schema<any, ModerationGuardrailInput> =
  core.serialization.object({
    executionMode: core.serialization.property(
      'execution_mode',
      core.serialization.lazy(() => guardrailExecutionMode).optional(),
    ),
    config: core.serialization.lazy(() => moderationConfig).optional(),
  });
export const moderationGuardrailInputResponse = moderationGuardrailInput;
export const moderationGuardrailInputRequest = moderationGuardrailInput;
