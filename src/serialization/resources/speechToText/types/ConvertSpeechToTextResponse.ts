import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  convertSpeechToTextResponseRequest,
  convertSpeechToTextResponseResponse,
} from '../../../../api/resources/speechToText/types/ConvertSpeechToTextResponse';
import type { MultichannelSpeechToTextResponseModel } from '../../../types/MultichannelSpeechToTextResponseModel';
import type { SpeechToTextChunkResponseModel } from '../../../types/SpeechToTextChunkResponseModel';
import type { SpeechToTextWebhookResponseModel } from '../../../types/SpeechToTextWebhookResponseModel';

export const ConvertSpeechToTextResponse: core.serialization.Schema<
  ConvertSpeechToTextResponse.Raw,
  ElevenLabs.speechToText.ConvertSpeechToTextResponse
> = convertSpeechToTextResponseResponse;

export declare namespace ConvertSpeechToTextResponse {
  export type Raw =
    | SpeechToTextChunkResponseModel.Raw
    | MultichannelSpeechToTextResponseModel.Raw
    | SpeechToTextWebhookResponseModel.Raw;
}
