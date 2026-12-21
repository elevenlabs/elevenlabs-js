import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  guardrailTriggeredRequest,
  guardrailTriggeredResponse,
} from '../../api/types/GuardrailTriggered';
import type { GuardrailTriggeredGuardrailTriggeredEvent } from './GuardrailTriggeredGuardrailTriggeredEvent';
import type { GuardrailTriggeredType } from './GuardrailTriggeredType';

export const GuardrailTriggered: core.serialization.Schema<
  GuardrailTriggered.Raw,
  ElevenLabs.GuardrailTriggered
> = guardrailTriggeredResponse;

export declare namespace GuardrailTriggered {
  export interface Raw {
    guardrail_triggered_event: GuardrailTriggeredGuardrailTriggeredEvent.Raw;
    type?: GuardrailTriggeredType.Raw | null;
  }
}
