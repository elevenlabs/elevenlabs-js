import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  convertSpeechToTextRequestEntityDetectionRequest,
  convertSpeechToTextRequestEntityDetectionResponse,
} from '../../../../api/resources/speechToText/types/ConvertSpeechToTextRequestEntityDetection';

export const ConvertSpeechToTextRequestEntityDetection: core.serialization.Schema<
  ConvertSpeechToTextRequestEntityDetection.Raw,
  ElevenLabs.speechToText.ConvertSpeechToTextRequestEntityDetection
> = convertSpeechToTextRequestEntityDetectionResponse;

export declare namespace ConvertSpeechToTextRequestEntityDetection {
  export type Raw = string | string[];
}
