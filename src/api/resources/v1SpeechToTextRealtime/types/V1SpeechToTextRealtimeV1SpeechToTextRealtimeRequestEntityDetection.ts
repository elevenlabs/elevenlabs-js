import * as core from '../../../../core';

/**
 * Detect entities on committed transcripts. Can be 'all', a single entity type or category, or a list of types/categories ('pii', 'phi', 'pci', 'other', 'offensive_language'). When enabled, detected entities are delivered in a separate 'committed_transcript_entities' event with their text, type, and character positions.
 */
export type V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection = string | string[];

export const v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection: core.serialization.Schema<
  any,
  V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.list(core.serialization.string()),
]);
export const v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetectionResponse =
  v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection;
export const v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetectionRequest =
  v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection;
