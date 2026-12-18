import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { convertSpeechToTextRequestTimestampsGranularity } from '../../../../api/resources/speechToText/types/ConvertSpeechToTextRequestTimestampsGranularity';

export const ConvertSpeechToTextRequestTimestampsGranularity: core.serialization.Schema<
  ConvertSpeechToTextRequestTimestampsGranularity.Raw,
  ElevenLabs.speechToText.ConvertSpeechToTextRequestTimestampsGranularity
> = convertSpeechToTextRequestTimestampsGranularity;

export declare namespace ConvertSpeechToTextRequestTimestampsGranularity {
  export type Raw = 'none' | 'word' | 'character';
}
