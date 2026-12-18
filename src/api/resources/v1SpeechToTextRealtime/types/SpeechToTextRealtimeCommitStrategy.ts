import * as core from '../../../../core';

export const SpeechToTextRealtimeCommitStrategy = {
  Manual: 'manual',
  Vad: 'vad',
  TurnPrediction: 'turn_prediction',
} as const;

export type SpeechToTextRealtimeCommitStrategy =
  (typeof SpeechToTextRealtimeCommitStrategy)[keyof typeof SpeechToTextRealtimeCommitStrategy];

export const speechToTextRealtimeCommitStrategy: core.serialization.Schema<
  any,
  SpeechToTextRealtimeCommitStrategy
> = core.serialization.enum_(['manual', 'vad', 'turn_prediction']);
