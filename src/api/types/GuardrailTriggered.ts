import * as core from '../../core';
import {
  GuardrailTriggeredGuardrailTriggeredEvent,
  guardrailTriggeredGuardrailTriggeredEvent,
} from './GuardrailTriggeredGuardrailTriggeredEvent';
import { GuardrailTriggeredType, guardrailTriggeredType } from './GuardrailTriggeredType';

export interface GuardrailTriggered {
  guardrailTriggeredEvent: GuardrailTriggeredGuardrailTriggeredEvent;
  type?: GuardrailTriggeredType;
}
/**
 * zurg schema for the GuardrailTriggered model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const guardrailTriggered: core.serialization.Schema<any, GuardrailTriggered> =
  core.serialization.object({
    guardrailTriggeredEvent: core.serialization.property(
      'guardrail_triggered_event',
      core.serialization.lazy(() => guardrailTriggeredGuardrailTriggeredEvent),
    ),
    type: core.serialization.lazy(() => guardrailTriggeredType).optional(),
  });
export const guardrailTriggeredResponse = guardrailTriggered;
export const guardrailTriggeredRequest = guardrailTriggered;
