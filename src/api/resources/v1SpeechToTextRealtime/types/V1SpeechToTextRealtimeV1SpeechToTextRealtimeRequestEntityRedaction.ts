import * as core from '../../../../core';

/**
 * Redact entities from committed transcripts. Accepts the same format as entity_detection: 'all', a category ('pii', 'phi', 'pci', 'other', 'offensive_language'), or specific entity types. The redacted text is delivered in a separate 'redacted_transcript' event after the committed transcript. If entity detection fails, an 'error' event is sent and the connection is closed. Cannot be combined with transcript_edit or infer_speaker_names.
 */
export type V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedaction = string | string[];

export const v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedaction: core.serialization.Schema<
  any,
  V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedaction
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.list(core.serialization.string()),
]);
export const v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedactionResponse =
  v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedaction;
export const v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedactionRequest =
  v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedaction;
