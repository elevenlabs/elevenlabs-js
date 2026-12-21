import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { focusGuardrailRequest, focusGuardrailResponse } from '../../api/types/FocusGuardrail';

export const FocusGuardrail: core.serialization.Schema<
  FocusGuardrail.Raw,
  ElevenLabs.FocusGuardrail
> = focusGuardrailResponse;

export declare namespace FocusGuardrail {
  export interface Raw {
    is_enabled?: boolean | null;
  }
}
