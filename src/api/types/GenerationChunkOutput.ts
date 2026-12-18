import * as core from '../../core';
import {
  GenerationChunkOutputContextAdherence,
  generationChunkOutputContextAdherence,
} from './GenerationChunkOutputContextAdherence';
import { AudioRefChunk, audioRefChunk } from './AudioRefChunk';
import { ConditionStrength, conditionStrength } from './ConditionStrength';

export interface GenerationChunkOutput {
  /** The text config to be generated for this chunk. Can contain an optional section name in square brackets at the beginning, e.g. [Verse 1], lyrics lines, and inline directions in curly braces, e.g. {scratching}. Section names must be between 1 and 100 characters. At most 30 lines are allowed, each at most 200 characters. */
  text: string;
  /** The duration of the chunk in milliseconds. Must be between 3000ms and 120000ms. */
  durationMs: number;
  /** The styles and musical directions that should be present in this chunk. Use English language for best results. The styles for the first chunk are the most important as they set the overall tone and genre. Styles for subsequent chunks can be used to add nuance, progression, emphasis, or change the direction of the song. Aim to have at least 6-7 styles in early chunks until the direction is established. Generic styles like 'great production quality' are good default styles to append to the list. */
  positiveStyles: string[];
  /** The styles and musical directions that should not be present in this chunk. Use English language for best results. Leaving empty is a good default, only use this field if you want to explicitly avoid a particular style or direction. */
  negativeStyles?: string[];
  /** How much the model adheres to the context of its surrounding chunks. Low adherence means the model can deviate from the context and be more creative. High adherence means the model will be more consistent with the context. */
  contextAdherence?: GenerationChunkOutputContextAdherence;
  /** The audio reference to condition the generation on. The first chunk is the most important as it will influence the generation of all subsequent chunks. Thus, if you want to apply conditioning to the entire song, start conditioning from the first chunk. */
  conditioningRef?: AudioRefChunk;
  /** How strongly the model adheres to the conditioning reference. Low strength means the model will be more creative and deviate from the reference. High strength means the model will be more consistent with the reference. */
  conditionStrength?: ConditionStrength;
}
/**
 * zurg schema for the GenerationChunkOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const generationChunkOutput: core.serialization.Schema<any, GenerationChunkOutput> =
  core.serialization.object({
    text: core.serialization.string(),
    durationMs: core.serialization.property('duration_ms', core.serialization.number()),
    positiveStyles: core.serialization.property(
      'positive_styles',
      core.serialization.list(core.serialization.string()),
    ),
    negativeStyles: core.serialization.property(
      'negative_styles',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    contextAdherence: core.serialization.property(
      'context_adherence',
      core.serialization.lazy(() => generationChunkOutputContextAdherence).optional(),
    ),
    conditioningRef: core.serialization.property(
      'conditioning_ref',
      core.serialization.lazy(() => audioRefChunk).optional(),
    ),
    conditionStrength: core.serialization.property(
      'condition_strength',
      core.serialization.lazy(() => conditionStrength).optional(),
    ),
  });
export const generationChunkOutputResponse = generationChunkOutput;
export const generationChunkOutputRequest = generationChunkOutput;
