import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  audioWithTimestampsAndVoiceSegmentsResponseModelRequest,
  audioWithTimestampsAndVoiceSegmentsResponseModelResponse,
} from '../../api/types/AudioWithTimestampsAndVoiceSegmentsResponseModel';
import type { CharacterAlignmentResponseModel } from './CharacterAlignmentResponseModel';
import type { VoiceSegment } from './VoiceSegment';

export const AudioWithTimestampsAndVoiceSegmentsResponseModel: core.serialization.Schema<
  AudioWithTimestampsAndVoiceSegmentsResponseModel.Raw,
  ElevenLabs.AudioWithTimestampsAndVoiceSegmentsResponseModel
> = audioWithTimestampsAndVoiceSegmentsResponseModelResponse;

export declare namespace AudioWithTimestampsAndVoiceSegmentsResponseModel {
  export interface Raw {
    audio_base64: string;
    alignment?: CharacterAlignmentResponseModel.Raw | null;
    normalized_alignment?: CharacterAlignmentResponseModel.Raw | null;
    voice_segments: VoiceSegment.Raw[];
  }
}
