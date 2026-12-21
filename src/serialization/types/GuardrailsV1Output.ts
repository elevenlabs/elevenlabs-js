import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  guardrailsV1OutputRequest,
  guardrailsV1OutputResponse,
} from '../../api/types/GuardrailsV1Output';
import type { ContentGuardrailOutput } from './ContentGuardrailOutput';
import type { CustomGuardrailOutput } from './CustomGuardrailOutput';
import type { FocusGuardrail } from './FocusGuardrail';
import type { GuardrailsV1OutputVersion } from './GuardrailsV1OutputVersion';
import type { HumanVoiceGuardrail } from './HumanVoiceGuardrail';
import type { PromptInjectionGuardrail } from './PromptInjectionGuardrail';
import type { SyntheticVoiceGuardrail } from './SyntheticVoiceGuardrail';

export const GuardrailsV1Output: core.serialization.Schema<
  GuardrailsV1Output.Raw,
  ElevenLabs.GuardrailsV1Output
> = guardrailsV1OutputResponse;

export declare namespace GuardrailsV1Output {
  export interface Raw {
    version?: GuardrailsV1OutputVersion.Raw | null;
    focus?: FocusGuardrail.Raw | null;
    prompt_injection?: PromptInjectionGuardrail.Raw | null;
    synthetic_voice?: SyntheticVoiceGuardrail.Raw | null;
    human_voice?: HumanVoiceGuardrail.Raw | null;
    content?: ContentGuardrailOutput.Raw | null;
    custom?: CustomGuardrailOutput.Raw | null;
  }
}
