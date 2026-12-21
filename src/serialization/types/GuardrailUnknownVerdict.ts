import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  guardrailUnknownVerdictRequest,
  guardrailUnknownVerdictResponse,
} from '../../api/types/GuardrailUnknownVerdict';

export const GuardrailUnknownVerdict: core.serialization.Schema<
  GuardrailUnknownVerdict.Raw,
  ElevenLabs.GuardrailUnknownVerdict
> = guardrailUnknownVerdictResponse;

export declare namespace GuardrailUnknownVerdict {
  export interface Raw {}
}
