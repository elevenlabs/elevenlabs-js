import * as core from '../../core';
import { GenerationReferenceType, generationReferenceType } from './GenerationReferenceType';

/**
 * The output of a prior generation on this API.
 */
export interface GenerationReference {
  type: 'generation';
  /** The ID of the generation whose output to use, as returned when the generation was created. */
  generationId: string;
}
/**
 * zurg schema for the GenerationReference model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const generationReference: core.serialization.Schema<any, GenerationReference> =
  core.serialization.object({
    generationId: core.serialization.property('generation_id', core.serialization.string()),
  }) as unknown as core.serialization.Schema<any, GenerationReference>;
export const generationReferenceResponse = generationReference;
export const generationReferenceRequest = generationReference;
