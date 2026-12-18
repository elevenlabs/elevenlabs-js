import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { guardrailTriggeredType } from '../../api/types/GuardrailTriggeredType';

export const GuardrailTriggeredType: core.serialization.Schema<
  GuardrailTriggeredType.Raw,
  ElevenLabs.GuardrailTriggeredType
> = guardrailTriggeredType;

export declare namespace GuardrailTriggeredType {
  export type Raw = 'guardrail_triggered';
}
