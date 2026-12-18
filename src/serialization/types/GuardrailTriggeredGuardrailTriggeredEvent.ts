import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  guardrailTriggeredGuardrailTriggeredEventRequest,
  guardrailTriggeredGuardrailTriggeredEventResponse,
} from '../../api/types/GuardrailTriggeredGuardrailTriggeredEvent';

export const GuardrailTriggeredGuardrailTriggeredEvent: core.serialization.Schema<
  GuardrailTriggeredGuardrailTriggeredEvent.Raw,
  ElevenLabs.GuardrailTriggeredGuardrailTriggeredEvent
> = guardrailTriggeredGuardrailTriggeredEventResponse;

export declare namespace GuardrailTriggeredGuardrailTriggeredEvent {
  export interface Raw {
    guardrail_name: string;
  }
}
