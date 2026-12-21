import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioAnalysisRequest, audioAnalysisResponse } from '../../api/types/AudioAnalysis';
import type { AudioAnalysisResult } from './AudioAnalysisResult';
import type { AudioAnalysisStatus } from './AudioAnalysisStatus';

export const AudioAnalysis: core.serialization.Schema<AudioAnalysis.Raw, ElevenLabs.AudioAnalysis> =
  audioAnalysisResponse;

export declare namespace AudioAnalysis {
  export interface Raw {
    status: AudioAnalysisStatus.Raw;
    data: AudioAnalysisResult.Raw | null;
    updated_at_ms?: number | null;
  }
}
