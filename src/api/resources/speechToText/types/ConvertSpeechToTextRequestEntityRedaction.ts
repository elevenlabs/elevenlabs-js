import * as core from '../../../../core';

/**
 * Redact entities from the transcript text. Accepts the same format as entity_detection: 'all', a category ('pii', 'phi'), or specific entity types. Must be a subset of entity_detection. When redaction is enabled, the entities field will not be returned.
 */
export type ConvertSpeechToTextRequestEntityRedaction = string | string[];

export const convertSpeechToTextRequestEntityRedaction: core.serialization.Schema<
  any,
  ConvertSpeechToTextRequestEntityRedaction
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.list(core.serialization.string()),
]);
export const convertSpeechToTextRequestEntityRedactionResponse =
  convertSpeechToTextRequestEntityRedaction;
export const convertSpeechToTextRequestEntityRedactionRequest =
  convertSpeechToTextRequestEntityRedaction;
