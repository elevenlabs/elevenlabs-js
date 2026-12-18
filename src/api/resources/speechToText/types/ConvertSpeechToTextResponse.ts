import * as core from '../../../../core';
import {
  SpeechToTextChunkResponseModel,
  speechToTextChunkResponseModel,
} from '../../../types/SpeechToTextChunkResponseModel';
import {
  MultichannelSpeechToTextResponseModel,
  multichannelSpeechToTextResponseModel,
} from '../../../types/MultichannelSpeechToTextResponseModel';
import {
  SpeechToTextWebhookResponseModel,
  speechToTextWebhookResponseModel,
} from '../../../types/SpeechToTextWebhookResponseModel';

export type ConvertSpeechToTextResponse =
  | SpeechToTextChunkResponseModel
  | MultichannelSpeechToTextResponseModel
  | SpeechToTextWebhookResponseModel;

export const convertSpeechToTextResponse: core.serialization.Schema<
  any,
  ConvertSpeechToTextResponse
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => speechToTextChunkResponseModel),
  core.serialization.lazy(() => multichannelSpeechToTextResponseModel),
  core.serialization.lazy(() => speechToTextWebhookResponseModel),
]);
export const convertSpeechToTextResponseResponse = convertSpeechToTextResponse;
export const convertSpeechToTextResponseRequest = convertSpeechToTextResponse;
