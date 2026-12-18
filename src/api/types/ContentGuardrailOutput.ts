import * as core from '../../core';
import { GuardrailExecutionMode, guardrailExecutionMode } from './GuardrailExecutionMode';
import { ContentConfig, contentConfig } from './ContentConfig';
import {
  ContentGuardrailOutputTriggerAction,
  contentGuardrailOutputTriggerAction,
} from './ContentGuardrailOutputTriggerAction';

export interface ContentGuardrailOutput {
  executionMode?: GuardrailExecutionMode;
  config?: ContentConfig;
  triggerAction?: ContentGuardrailOutputTriggerAction;
}
/**
 * zurg schema for the ContentGuardrailOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const contentGuardrailOutput: core.serialization.Schema<any, ContentGuardrailOutput> =
  core.serialization.object({
    executionMode: core.serialization.property(
      'execution_mode',
      core.serialization.lazy(() => guardrailExecutionMode).optional(),
    ),
    config: core.serialization.lazy(() => contentConfig).optional(),
    triggerAction: core.serialization.property(
      'trigger_action',
      core.serialization.lazy(() => contentGuardrailOutputTriggerAction).optional(),
    ),
  });
export const contentGuardrailOutputResponse = contentGuardrailOutput;
export const contentGuardrailOutputRequest = contentGuardrailOutput;
