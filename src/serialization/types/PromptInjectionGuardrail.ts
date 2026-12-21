import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  promptInjectionGuardrailRequest,
  promptInjectionGuardrailResponse,
} from '../../api/types/PromptInjectionGuardrail';

export const PromptInjectionGuardrail: core.serialization.Schema<
  PromptInjectionGuardrail.Raw,
  ElevenLabs.PromptInjectionGuardrail
> = promptInjectionGuardrailResponse;

export declare namespace PromptInjectionGuardrail {
  export interface Raw {
    is_enabled?: boolean | null;
  }
}
