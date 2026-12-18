import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { speechToTextRealtimeCommitStrategy } from '../../../../api/resources/v1SpeechToTextRealtime/types/SpeechToTextRealtimeCommitStrategy';

export const SpeechToTextRealtimeCommitStrategy: core.serialization.Schema<
  SpeechToTextRealtimeCommitStrategy.Raw,
  ElevenLabs.speechToText.SpeechToTextRealtimeCommitStrategy
> = speechToTextRealtimeCommitStrategy;

export declare namespace SpeechToTextRealtimeCommitStrategy {
  export type Raw = 'manual' | 'vad' | 'turn_prediction';
}
