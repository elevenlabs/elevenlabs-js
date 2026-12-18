import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  syntheticVoiceGuardrailRequest,
  syntheticVoiceGuardrailResponse,
} from '../../api/types/SyntheticVoiceGuardrail';

export const SyntheticVoiceGuardrail: core.serialization.Schema<
  SyntheticVoiceGuardrail.Raw,
  ElevenLabs.SyntheticVoiceGuardrail
> = syntheticVoiceGuardrailResponse;

export declare namespace SyntheticVoiceGuardrail {
  export interface Raw {
    is_enabled?: boolean | null;
  }
}
