import * as core from '../../../../core';

/**
 * Detect entities in the transcript. Can be 'all' to detect all entities, a single entity type or category string, or a list of entity types/categories. Categories include 'pii', 'phi', 'pci', 'other', 'offensive_language'. When enabled, detected entities will be returned in the 'entities' field with their text, type, and character positions.
 */
export type ConvertSpeechToTextRequestEntityDetection = string | string[];

export const convertSpeechToTextRequestEntityDetection: core.serialization.Schema<
  any,
  ConvertSpeechToTextRequestEntityDetection
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.list(core.serialization.string()),
]);
export const convertSpeechToTextRequestEntityDetectionResponse =
  convertSpeechToTextRequestEntityDetection;
export const convertSpeechToTextRequestEntityDetectionRequest =
  convertSpeechToTextRequestEntityDetection;
