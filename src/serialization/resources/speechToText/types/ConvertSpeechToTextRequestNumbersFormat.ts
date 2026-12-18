import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { convertSpeechToTextRequestNumbersFormat } from '../../../../api/resources/speechToText/types/ConvertSpeechToTextRequestNumbersFormat';

export const ConvertSpeechToTextRequestNumbersFormat: core.serialization.Schema<
  ConvertSpeechToTextRequestNumbersFormat.Raw,
  ElevenLabs.speechToText.ConvertSpeechToTextRequestNumbersFormat
> = convertSpeechToTextRequestNumbersFormat;

export declare namespace ConvertSpeechToTextRequestNumbersFormat {
  export type Raw = 'digits' | 'words';
}
