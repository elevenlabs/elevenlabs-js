import * as core from '../../core';
import { GuardrailExecutionMode, guardrailExecutionMode } from './GuardrailExecutionMode';
import { ContentConfig, contentConfig } from './ContentConfig';
import {
  ContentGuardrailInputTriggerAction,
  contentGuardrailInputTriggerAction,
} from './ContentGuardrailInputTriggerAction';

export interface ContentGuardrailInput {
  executionMode?: GuardrailExecutionMode;
  config?: ContentConfig;
  triggerAction?: ContentGuardrailInputTriggerAction;
}
/**
 * zurg schema for the ContentGuardrailInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const contentGuardrailInput: core.serialization.Schema<any, ContentGuardrailInput> =
  core.serialization.object({
    executionMode: core.serialization.property(
      'execution_mode',
      core.serialization.lazy(() => guardrailExecutionMode).optional(),
    ),
    config: core.serialization.lazy(() => contentConfig).optional(),
    triggerAction: core.serialization.property(
      'trigger_action',
      core.serialization.lazy(() => contentGuardrailInputTriggerAction).optional(),
    ),
  });
export const contentGuardrailInputResponse = contentGuardrailInput;
export const contentGuardrailInputRequest = contentGuardrailInput;
