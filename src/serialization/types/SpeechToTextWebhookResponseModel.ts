import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechToTextWebhookResponseModelRequest,
  speechToTextWebhookResponseModelResponse,
} from '../../api/types/SpeechToTextWebhookResponseModel';

export const SpeechToTextWebhookResponseModel: core.serialization.Schema<
  SpeechToTextWebhookResponseModel.Raw,
  ElevenLabs.SpeechToTextWebhookResponseModel
> = speechToTextWebhookResponseModelResponse;

export declare namespace SpeechToTextWebhookResponseModel {
  export interface Raw {
    message: string;
    request_id: string;
    transcription_id?: string | null;
  }
}
