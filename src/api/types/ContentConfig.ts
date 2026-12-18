import * as core from '../../core';
import { ContentThresholdGuardrail, contentThresholdGuardrail } from './ContentThresholdGuardrail';

export interface ContentConfig {
  sexual?: ContentThresholdGuardrail;
  violence?: ContentThresholdGuardrail;
  harassment?: ContentThresholdGuardrail;
  selfHarm?: ContentThresholdGuardrail;
  profanity?: ContentThresholdGuardrail;
  religionOrPolitics?: ContentThresholdGuardrail;
  medicalAndLegalInformation?: ContentThresholdGuardrail;
}
/**
 * zurg schema for the ContentConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const contentConfig: core.serialization.Schema<any, ContentConfig> =
  core.serialization.object({
    sexual: core.serialization.lazy(() => contentThresholdGuardrail).optional(),
    violence: core.serialization.lazy(() => contentThresholdGuardrail).optional(),
    harassment: core.serialization.lazy(() => contentThresholdGuardrail).optional(),
    selfHarm: core.serialization.property(
      'self_harm',
      core.serialization.lazy(() => contentThresholdGuardrail).optional(),
    ),
    profanity: core.serialization.lazy(() => contentThresholdGuardrail).optional(),
    religionOrPolitics: core.serialization.property(
      'religion_or_politics',
      core.serialization.lazy(() => contentThresholdGuardrail).optional(),
    ),
    medicalAndLegalInformation: core.serialization.property(
      'medical_and_legal_information',
      core.serialization.lazy(() => contentThresholdGuardrail).optional(),
    ),
  });
export const contentConfigResponse = contentConfig;
export const contentConfigRequest = contentConfig;
