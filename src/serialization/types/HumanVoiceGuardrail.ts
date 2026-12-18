import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  humanVoiceGuardrailRequest,
  humanVoiceGuardrailResponse,
} from '../../api/types/HumanVoiceGuardrail';

export const HumanVoiceGuardrail: core.serialization.Schema<
  HumanVoiceGuardrail.Raw,
  ElevenLabs.HumanVoiceGuardrail
> = humanVoiceGuardrailResponse;

export declare namespace HumanVoiceGuardrail {
  export interface Raw {
    is_enabled?: boolean | null;
  }
}
