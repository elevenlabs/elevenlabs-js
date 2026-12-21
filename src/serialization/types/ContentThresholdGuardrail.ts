import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  contentThresholdGuardrailRequest,
  contentThresholdGuardrailResponse,
} from '../../api/types/ContentThresholdGuardrail';
import type { ContentThresholdGuardrailThreshold } from './ContentThresholdGuardrailThreshold';

export const ContentThresholdGuardrail: core.serialization.Schema<
  ContentThresholdGuardrail.Raw,
  ElevenLabs.ContentThresholdGuardrail
> = contentThresholdGuardrailResponse;

export declare namespace ContentThresholdGuardrail {
  export interface Raw {
    is_enabled?: boolean | null;
    threshold?: ContentThresholdGuardrailThreshold.Raw | null;
  }
}
