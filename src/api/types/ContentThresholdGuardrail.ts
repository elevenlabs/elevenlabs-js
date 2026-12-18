import * as core from '../../core';
import {
  ContentThresholdGuardrailThreshold,
  contentThresholdGuardrailThreshold,
} from './ContentThresholdGuardrailThreshold';

export interface ContentThresholdGuardrail {
  isEnabled?: boolean;
  threshold?: ContentThresholdGuardrailThreshold;
}
/**
 * zurg schema for the ContentThresholdGuardrail model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const contentThresholdGuardrail: core.serialization.Schema<any, ContentThresholdGuardrail> =
  core.serialization.object({
    isEnabled: core.serialization.property('is_enabled', core.serialization.boolean().optional()),
    threshold: core.serialization.lazy(() => contentThresholdGuardrailThreshold).optional(),
  });
export const contentThresholdGuardrailResponse = contentThresholdGuardrail;
export const contentThresholdGuardrailRequest = contentThresholdGuardrail;
