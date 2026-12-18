import * as core from '../../../../../../core';
import {
  SpeechToTextChunkResponseModel,
  speechToTextChunkResponseModel,
} from '../../../../../types/SpeechToTextChunkResponseModel';
import {
  MultichannelSpeechToTextResponseModel,
  multichannelSpeechToTextResponseModel,
} from '../../../../../types/MultichannelSpeechToTextResponseModel';

export type GetTranscriptsResponse =
  | SpeechToTextChunkResponseModel
  | MultichannelSpeechToTextResponseModel;

export const getTranscriptsResponse: core.serialization.Schema<any, GetTranscriptsResponse> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => speechToTextChunkResponseModel),
    core.serialization.lazy(() => multichannelSpeechToTextResponseModel),
  ]);
export const getTranscriptsResponseResponse = getTranscriptsResponse;
export const getTranscriptsResponseRequest = getTranscriptsResponse;
