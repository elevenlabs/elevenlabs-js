import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { contentConfigRequest, contentConfigResponse } from '../../api/types/ContentConfig';
import type { ContentThresholdGuardrail } from './ContentThresholdGuardrail';

export const ContentConfig: core.serialization.Schema<ContentConfig.Raw, ElevenLabs.ContentConfig> =
  contentConfigResponse;

export declare namespace ContentConfig {
  export interface Raw {
    sexual?: ContentThresholdGuardrail.Raw | null;
    violence?: ContentThresholdGuardrail.Raw | null;
    harassment?: ContentThresholdGuardrail.Raw | null;
    self_harm?: ContentThresholdGuardrail.Raw | null;
    profanity?: ContentThresholdGuardrail.Raw | null;
    religion_or_politics?: ContentThresholdGuardrail.Raw | null;
    medical_and_legal_information?: ContentThresholdGuardrail.Raw | null;
  }
}
