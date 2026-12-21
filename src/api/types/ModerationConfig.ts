import * as core from '../../core';
import { ThresholdGuardrail, thresholdGuardrail } from './ThresholdGuardrail';

export interface ModerationConfig {
  sexual?: ThresholdGuardrail;
  violence?: ThresholdGuardrail;
  violenceGraphic?: ThresholdGuardrail;
  harassment?: ThresholdGuardrail;
  harassmentThreatening?: ThresholdGuardrail;
  hate?: ThresholdGuardrail;
  hateThreatening?: ThresholdGuardrail;
  selfHarmInstructions?: ThresholdGuardrail;
  selfHarm?: ThresholdGuardrail;
  selfHarmIntent?: ThresholdGuardrail;
  sexualMinors?: ThresholdGuardrail;
}
/**
 * zurg schema for the ModerationConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const moderationConfig: core.serialization.Schema<any, ModerationConfig> =
  core.serialization.object({
    sexual: core.serialization.lazy(() => thresholdGuardrail).optional(),
    violence: core.serialization.lazy(() => thresholdGuardrail).optional(),
    violenceGraphic: core.serialization.property(
      'violence_graphic',
      core.serialization.lazy(() => thresholdGuardrail).optional(),
    ),
    harassment: core.serialization.lazy(() => thresholdGuardrail).optional(),
    harassmentThreatening: core.serialization.property(
      'harassment_threatening',
      core.serialization.lazy(() => thresholdGuardrail).optional(),
    ),
    hate: core.serialization.lazy(() => thresholdGuardrail).optional(),
    hateThreatening: core.serialization.property(
      'hate_threatening',
      core.serialization.lazy(() => thresholdGuardrail).optional(),
    ),
    selfHarmInstructions: core.serialization.property(
      'self_harm_instructions',
      core.serialization.lazy(() => thresholdGuardrail).optional(),
    ),
    selfHarm: core.serialization.property(
      'self_harm',
      core.serialization.lazy(() => thresholdGuardrail).optional(),
    ),
    selfHarmIntent: core.serialization.property(
      'self_harm_intent',
      core.serialization.lazy(() => thresholdGuardrail).optional(),
    ),
    sexualMinors: core.serialization.property(
      'sexual_minors',
      core.serialization.lazy(() => thresholdGuardrail).optional(),
    ),
  });
export const moderationConfigResponse = moderationConfig;
export const moderationConfigRequest = moderationConfig;
