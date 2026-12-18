import * as core from '../../core';
import { GuardrailExecutionMode, guardrailExecutionMode } from './GuardrailExecutionMode';
import { ModerationConfig, moderationConfig } from './ModerationConfig';

export interface ModerationGuardrailOutput {
  executionMode?: GuardrailExecutionMode;
  config?: ModerationConfig;
}
/**
 * zurg schema for the ModerationGuardrailOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const moderationGuardrailOutput: core.serialization.Schema<any, ModerationGuardrailOutput> =
  core.serialization.object({
    executionMode: core.serialization.property(
      'execution_mode',
      core.serialization.lazy(() => guardrailExecutionMode).optional(),
    ),
    config: core.serialization.lazy(() => moderationConfig).optional(),
  });
export const moderationGuardrailOutputResponse = moderationGuardrailOutput;
export const moderationGuardrailOutputRequest = moderationGuardrailOutput;
