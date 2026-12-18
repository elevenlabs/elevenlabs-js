import * as core from '../../core';

export interface GuardrailTriggeredGuardrailTriggeredEvent {
  guardrailName: string;
}
/**
 * zurg schema for the GuardrailTriggeredGuardrailTriggeredEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const guardrailTriggeredGuardrailTriggeredEvent: core.serialization.Schema<
  any,
  GuardrailTriggeredGuardrailTriggeredEvent
> = core.serialization.object({
  guardrailName: core.serialization.property('guardrail_name', core.serialization.string()),
});
export const guardrailTriggeredGuardrailTriggeredEventResponse =
  guardrailTriggeredGuardrailTriggeredEvent;
export const guardrailTriggeredGuardrailTriggeredEventRequest =
  guardrailTriggeredGuardrailTriggeredEvent;
