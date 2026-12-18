import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { speechToTextRealtimeModelId } from '../../../../api/resources/v1SpeechToTextRealtime/types/SpeechToTextRealtimeModelId';

export const SpeechToTextRealtimeModelId: core.serialization.Schema<
  SpeechToTextRealtimeModelId.Raw,
  ElevenLabs.speechToText.SpeechToTextRealtimeModelId
> = speechToTextRealtimeModelId;

export declare namespace SpeechToTextRealtimeModelId {
  export type Raw = 'scribe_v2_realtime' | 'scribe_v3_live';
}
