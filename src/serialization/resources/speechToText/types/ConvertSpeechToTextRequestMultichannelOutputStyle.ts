import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { convertSpeechToTextRequestMultichannelOutputStyle } from '../../../../api/resources/speechToText/types/ConvertSpeechToTextRequestMultichannelOutputStyle';

export const ConvertSpeechToTextRequestMultichannelOutputStyle: core.serialization.Schema<
  ConvertSpeechToTextRequestMultichannelOutputStyle.Raw,
  ElevenLabs.speechToText.ConvertSpeechToTextRequestMultichannelOutputStyle
> = convertSpeechToTextRequestMultichannelOutputStyle;

export declare namespace ConvertSpeechToTextRequestMultichannelOutputStyle {
  export type Raw = 'separate' | 'combined';
}
