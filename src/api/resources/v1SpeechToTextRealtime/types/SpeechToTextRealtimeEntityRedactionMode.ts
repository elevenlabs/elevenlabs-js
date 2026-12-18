import * as core from '../../../../core';

export const SpeechToTextRealtimeEntityRedactionMode = {
  EntityType: 'entity_type',
  EnumeratedEntityType: 'enumerated_entity_type',
  Redacted: 'redacted',
} as const;

export type SpeechToTextRealtimeEntityRedactionMode =
  (typeof SpeechToTextRealtimeEntityRedactionMode)[keyof typeof SpeechToTextRealtimeEntityRedactionMode];

export const speechToTextRealtimeEntityRedactionMode: core.serialization.Schema<
  any,
  SpeechToTextRealtimeEntityRedactionMode
> = core.serialization.enum_(['entity_type', 'enumerated_entity_type', 'redacted']);
