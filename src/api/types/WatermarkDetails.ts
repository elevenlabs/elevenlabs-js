import * as core from '../../core';

export interface WatermarkDetails {
  /** Product that generated the audio, when known. */
  product?: string;
  /** Generating model, when known. */
  model?: string;
  /** Generation time, when known. */
  generatedAt?: string;
  /** Identifier of the matched generation record, when known. */
  uniqueId?: string;
}
/**
 * zurg schema for the WatermarkDetails model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const watermarkDetails: core.serialization.Schema<any, WatermarkDetails> =
  core.serialization.object({
    product: core.serialization.string().optional(),
    model: core.serialization.string().optional(),
    generatedAt: core.serialization.property(
      'generated_at',
      core.serialization.string().optional(),
    ),
    uniqueId: core.serialization.property('unique_id', core.serialization.string().optional()),
  });
export const watermarkDetailsResponse = watermarkDetails;
export const watermarkDetailsRequest = watermarkDetails;
