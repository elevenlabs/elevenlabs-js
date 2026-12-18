import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  guardrailLlmVerdictRequest,
  guardrailLlmVerdictResponse,
} from '../../api/types/GuardrailLlmVerdict';

export const GuardrailLlmVerdict: core.serialization.Schema<
  GuardrailLlmVerdict.Raw,
  ElevenLabs.GuardrailLlmVerdict
> = guardrailLlmVerdictResponse;

export declare namespace GuardrailLlmVerdict {
  export interface Raw {
    rationale: string;
  }
}
