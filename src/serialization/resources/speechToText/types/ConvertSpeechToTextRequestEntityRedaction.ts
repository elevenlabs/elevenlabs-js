import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  convertSpeechToTextRequestEntityRedactionRequest,
  convertSpeechToTextRequestEntityRedactionResponse,
} from '../../../../api/resources/speechToText/types/ConvertSpeechToTextRequestEntityRedaction';

export const ConvertSpeechToTextRequestEntityRedaction: core.serialization.Schema<
  ConvertSpeechToTextRequestEntityRedaction.Raw,
  ElevenLabs.speechToText.ConvertSpeechToTextRequestEntityRedaction
> = convertSpeechToTextRequestEntityRedactionResponse;

export declare namespace ConvertSpeechToTextRequestEntityRedaction {
  export type Raw = string | string[];
}
