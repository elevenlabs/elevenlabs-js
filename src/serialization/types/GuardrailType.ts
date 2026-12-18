import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { guardrailType } from '../../api/types/GuardrailType';

export const GuardrailType: core.serialization.Schema<GuardrailType.Raw, ElevenLabs.GuardrailType> =
  guardrailType;

export declare namespace GuardrailType {
  export type Raw =
    | 'custom'
    | 'prompt_injection'
    | 'self_harm_intent'
    | 'violence_graphic'
    | 'sexual'
    | 'violence'
    | 'harassment'
    | 'sexual_minors'
    | 'self_harm'
    | 'self_harm_instructions'
    | 'harassment_threatening'
    | 'hate'
    | 'hate_threatening'
    | 'profanity'
    | 'religion_or_politics'
    | 'medical_and_legal'
    | 'synthetic_voice'
    | 'human_voice'
    | 'guardrail';
}
