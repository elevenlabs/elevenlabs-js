import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  convertSpeechToTextRequestWebhookMetadataRequest,
  convertSpeechToTextRequestWebhookMetadataResponse,
} from '../../../../api/resources/speechToText/types/ConvertSpeechToTextRequestWebhookMetadata';

export const ConvertSpeechToTextRequestWebhookMetadata: core.serialization.Schema<
  ConvertSpeechToTextRequestWebhookMetadata.Raw,
  ElevenLabs.speechToText.ConvertSpeechToTextRequestWebhookMetadata
> = convertSpeechToTextRequestWebhookMetadataResponse;

export declare namespace ConvertSpeechToTextRequestWebhookMetadata {
  export type Raw = string | Record<string, unknown>;
}
