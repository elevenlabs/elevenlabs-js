import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  getTranscriptsResponseRequest,
  getTranscriptsResponseResponse,
} from '../../../../../../api/resources/speechToText/resources/transcripts/types/GetTranscriptsResponse';
import type { MultichannelSpeechToTextResponseModel } from '../../../../../types/MultichannelSpeechToTextResponseModel';
import type { SpeechToTextChunkResponseModel } from '../../../../../types/SpeechToTextChunkResponseModel';

export const GetTranscriptsResponse: core.serialization.Schema<
  GetTranscriptsResponse.Raw,
  ElevenLabs.speechToText.transcripts.GetTranscriptsResponse
> = getTranscriptsResponseResponse;

export declare namespace GetTranscriptsResponse {
  export type Raw = SpeechToTextChunkResponseModel.Raw | MultichannelSpeechToTextResponseModel.Raw;
}
