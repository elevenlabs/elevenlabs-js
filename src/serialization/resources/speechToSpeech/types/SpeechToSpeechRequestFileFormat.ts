import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { speechToSpeechRequestFileFormat } from '../../../../api/resources/speechToSpeech/types/SpeechToSpeechRequestFileFormat';

export const SpeechToSpeechRequestFileFormat: core.serialization.Schema<
  SpeechToSpeechRequestFileFormat.Raw,
  ElevenLabs.speechToSpeech.SpeechToSpeechRequestFileFormat
> = speechToSpeechRequestFileFormat;

export declare namespace SpeechToSpeechRequestFileFormat {
  export type Raw = 'pcm_s16le_16' | 'other';
}
