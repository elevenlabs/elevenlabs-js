import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { convertSpeechToTextRequestFileFormat } from '../../../../api/resources/speechToText/types/ConvertSpeechToTextRequestFileFormat';

export const ConvertSpeechToTextRequestFileFormat: core.serialization.Schema<
  ConvertSpeechToTextRequestFileFormat.Raw,
  ElevenLabs.speechToText.ConvertSpeechToTextRequestFileFormat
> = convertSpeechToTextRequestFileFormat;

export declare namespace ConvertSpeechToTextRequestFileFormat {
  export type Raw = 'pcm_s16le_16' | 'other';
}
