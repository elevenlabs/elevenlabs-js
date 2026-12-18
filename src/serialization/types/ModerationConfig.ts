import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  moderationConfigRequest,
  moderationConfigResponse,
} from '../../api/types/ModerationConfig';
import type { ThresholdGuardrail } from './ThresholdGuardrail';

export const ModerationConfig: core.serialization.Schema<
  ModerationConfig.Raw,
  ElevenLabs.ModerationConfig
> = moderationConfigResponse;

export declare namespace ModerationConfig {
  export interface Raw {
    sexual?: ThresholdGuardrail.Raw | null;
    violence?: ThresholdGuardrail.Raw | null;
    violence_graphic?: ThresholdGuardrail.Raw | null;
    harassment?: ThresholdGuardrail.Raw | null;
    harassment_threatening?: ThresholdGuardrail.Raw | null;
    hate?: ThresholdGuardrail.Raw | null;
    hate_threatening?: ThresholdGuardrail.Raw | null;
    self_harm_instructions?: ThresholdGuardrail.Raw | null;
    self_harm?: ThresholdGuardrail.Raw | null;
    self_harm_intent?: ThresholdGuardrail.Raw | null;
    sexual_minors?: ThresholdGuardrail.Raw | null;
  }
}
