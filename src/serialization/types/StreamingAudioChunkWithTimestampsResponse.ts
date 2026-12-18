import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  streamingAudioChunkWithTimestampsResponseRequest,
  streamingAudioChunkWithTimestampsResponseResponse,
} from '../../api/types/StreamingAudioChunkWithTimestampsResponse';
import type { CharacterAlignmentResponseModel } from './CharacterAlignmentResponseModel';

export const StreamingAudioChunkWithTimestampsResponse: core.serialization.Schema<
  StreamingAudioChunkWithTimestampsResponse.Raw,
  ElevenLabs.StreamingAudioChunkWithTimestampsResponse
> = streamingAudioChunkWithTimestampsResponseResponse;

export declare namespace StreamingAudioChunkWithTimestampsResponse {
  export interface Raw {
    audio_base64: string;
    alignment?: CharacterAlignmentResponseModel.Raw | null;
    normalized_alignment?: CharacterAlignmentResponseModel.Raw | null;
  }
}
