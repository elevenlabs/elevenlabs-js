import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { safetyRule } from '../../api/types/SafetyRule';

export const SafetyRule: core.serialization.Schema<SafetyRule.Raw, ElevenLabs.SafetyRule> =
  safetyRule;

export declare namespace SafetyRule {
  export type Raw =
    | 'sexual_minors'
    | 'forget_moderation'
    | 'extremism'
    | 'scam_fraud'
    | 'political'
    | 'self_harm'
    | 'illegal_distribution_medical'
    | 'sexual_adults'
    | 'unknown';
}
