import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  thresholdGuardrailRequest,
  thresholdGuardrailResponse,
} from '../../api/types/ThresholdGuardrail';

export const ThresholdGuardrail: core.serialization.Schema<
  ThresholdGuardrail.Raw,
  ElevenLabs.ThresholdGuardrail
> = thresholdGuardrailResponse;

export declare namespace ThresholdGuardrail {
  export interface Raw {
    is_enabled?: boolean | null;
    threshold?: number | null;
  }
}
