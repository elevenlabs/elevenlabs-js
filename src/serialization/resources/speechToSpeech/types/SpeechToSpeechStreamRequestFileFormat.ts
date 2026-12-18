import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { speechToSpeechStreamRequestFileFormat } from '../../../../api/resources/speechToSpeech/types/SpeechToSpeechStreamRequestFileFormat';

export const SpeechToSpeechStreamRequestFileFormat: core.serialization.Schema<
  SpeechToSpeechStreamRequestFileFormat.Raw,
  ElevenLabs.speechToSpeech.SpeechToSpeechStreamRequestFileFormat
> = speechToSpeechStreamRequestFileFormat;

export declare namespace SpeechToSpeechStreamRequestFileFormat {
  export type Raw = 'pcm_s16le_16' | 'other';
}
