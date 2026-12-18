import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { speechToSpeechStreamRequestVoiceChangerMode } from '../../../../api/resources/speechToSpeech/types/SpeechToSpeechStreamRequestVoiceChangerMode';

export const SpeechToSpeechStreamRequestVoiceChangerMode: core.serialization.Schema<
  SpeechToSpeechStreamRequestVoiceChangerMode.Raw,
  ElevenLabs.speechToSpeech.SpeechToSpeechStreamRequestVoiceChangerMode
> = speechToSpeechStreamRequestVoiceChangerMode;

export declare namespace SpeechToSpeechStreamRequestVoiceChangerMode {
  export type Raw = 'speech' | 'singing';
}
