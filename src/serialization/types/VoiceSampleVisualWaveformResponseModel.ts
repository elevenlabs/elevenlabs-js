import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  voiceSampleVisualWaveformResponseModelRequest,
  voiceSampleVisualWaveformResponseModelResponse,
} from '../../api/types/VoiceSampleVisualWaveformResponseModel';

export const VoiceSampleVisualWaveformResponseModel: core.serialization.Schema<
  VoiceSampleVisualWaveformResponseModel.Raw,
  ElevenLabs.VoiceSampleVisualWaveformResponseModel
> = voiceSampleVisualWaveformResponseModelResponse;

export declare namespace VoiceSampleVisualWaveformResponseModel {
  export interface Raw {
    sample_id: string;
    visual_waveform: number[];
  }
}
