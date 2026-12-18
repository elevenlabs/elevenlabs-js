import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetectionRequest,
  v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetectionResponse,
} from '../../../../api/resources/v1SpeechToTextRealtime/types/V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection';

export const V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection: core.serialization.Schema<
  V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection.Raw,
  ElevenLabs.speechToText.V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection
> = v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetectionResponse;

export declare namespace V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection {
  export type Raw = string | string[];
}
