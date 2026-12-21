import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { speechToSpeechRequestVoiceChangerMode } from '../../../../api/resources/speechToSpeech/types/SpeechToSpeechRequestVoiceChangerMode';

export const SpeechToSpeechRequestVoiceChangerMode: core.serialization.Schema<
  SpeechToSpeechRequestVoiceChangerMode.Raw,
  ElevenLabs.speechToSpeech.SpeechToSpeechRequestVoiceChangerMode
> = speechToSpeechRequestVoiceChangerMode;

export declare namespace SpeechToSpeechRequestVoiceChangerMode {
  export type Raw = 'speech' | 'singing';
}
