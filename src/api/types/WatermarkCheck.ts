import * as core from '../../core';
import { WatermarkDetails, watermarkDetails } from './WatermarkDetails';

export interface WatermarkCheck {
  /** True when an ElevenLabs watermark was found. */
  isDetected: boolean;
  /** Matched generation record. Null when none matched. */
  details?: WatermarkDetails;
}
/**
 * zurg schema for the WatermarkCheck model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const watermarkCheck: core.serialization.Schema<any, WatermarkCheck> =
  core.serialization.object({
    isDetected: core.serialization.property('is_detected', core.serialization.boolean()),
    details: core.serialization.lazy(() => watermarkDetails).optional(),
  });
export const watermarkCheckResponse = watermarkCheck;
export const watermarkCheckRequest = watermarkCheck;
