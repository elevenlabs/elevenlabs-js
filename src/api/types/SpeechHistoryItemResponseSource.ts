import * as core from '../../core';

export const SpeechHistoryItemResponseSource = {
  Tts: 'TTS',
  Sts: 'STS',
  Projects: 'Projects',
  Pd: 'PD',
  An: 'AN',
  Dubbing: 'Dubbing',
  PlayApi: 'PlayAPI',
  ConvAi: 'ConvAI',
  VoiceGeneration: 'VoiceGeneration',
  InVpc: 'InVPC',
  Flows: 'Flows',
  VoicePreview: 'VoicePreview',
} as const;

export type SpeechHistoryItemResponseSource =
  (typeof SpeechHistoryItemResponseSource)[keyof typeof SpeechHistoryItemResponseSource];

export const speechHistoryItemResponseSource: core.serialization.Schema<
  any,
  SpeechHistoryItemResponseSource
> = core.serialization.enum_([
  'TTS',
  'STS',
  'Projects',
  'PD',
  'AN',
  'Dubbing',
  'PlayAPI',
  'ConvAI',
  'VoiceGeneration',
  'InVPC',
  'Flows',
  'VoicePreview',
]);
