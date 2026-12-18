import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { speechToTextRealtimeEntityRedactionMode } from '../../../../api/resources/v1SpeechToTextRealtime/types/SpeechToTextRealtimeEntityRedactionMode';

export const SpeechToTextRealtimeEntityRedactionMode: core.serialization.Schema<
  SpeechToTextRealtimeEntityRedactionMode.Raw,
  ElevenLabs.speechToText.SpeechToTextRealtimeEntityRedactionMode
> = speechToTextRealtimeEntityRedactionMode;

export declare namespace SpeechToTextRealtimeEntityRedactionMode {
  export type Raw = 'entity_type' | 'enumerated_entity_type' | 'redacted';
}
