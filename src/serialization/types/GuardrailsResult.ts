import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  guardrailsResultRequest,
  guardrailsResultResponse,
} from '../../api/types/GuardrailsResult';

export const GuardrailsResult: core.serialization.Schema<
  GuardrailsResult.Raw,
  ElevenLabs.GuardrailsResult
> = guardrailsResultResponse;

export declare namespace GuardrailsResult {
  export interface Raw {
    triggered?: boolean | null;
  }
}
