import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  guardrailClassifierVerdictRequest,
  guardrailClassifierVerdictResponse,
} from '../../api/types/GuardrailClassifierVerdict';

export const GuardrailClassifierVerdict: core.serialization.Schema<
  GuardrailClassifierVerdict.Raw,
  ElevenLabs.GuardrailClassifierVerdict
> = guardrailClassifierVerdictResponse;

export declare namespace GuardrailClassifierVerdict {
  export interface Raw {
    score: number;
    threshold: number;
  }
}
