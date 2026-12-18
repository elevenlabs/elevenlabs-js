import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  streamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelRequest,
  streamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelResponse,
} from '../../api/types/StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel';
import type { CharacterAlignmentResponseModel } from './CharacterAlignmentResponseModel';
import type { VoiceSegment } from './VoiceSegment';

export const StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel: core.serialization.Schema<
  StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel.Raw,
  ElevenLabs.StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel
> = streamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelResponse;

export declare namespace StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModel {
  export interface Raw {
    audio_base64: string;
    alignment?: CharacterAlignmentResponseModel.Raw | null;
    normalized_alignment?: CharacterAlignmentResponseModel.Raw | null;
    voice_segments: VoiceSegment.Raw[];
  }
}
