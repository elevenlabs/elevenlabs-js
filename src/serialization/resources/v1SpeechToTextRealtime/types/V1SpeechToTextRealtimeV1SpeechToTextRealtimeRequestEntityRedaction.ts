import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedactionRequest,
  v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedactionResponse,
} from '../../../../api/resources/v1SpeechToTextRealtime/types/V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedaction';

export const V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedaction: core.serialization.Schema<
  V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedaction.Raw,
  ElevenLabs.speechToText.V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedaction
> = v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedactionResponse;

export declare namespace V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityRedaction {
  export type Raw = string | string[];
}
