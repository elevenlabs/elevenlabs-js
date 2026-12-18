import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioAnalysisStatus } from '../../api/types/AudioAnalysisStatus';

export const AudioAnalysisStatus: core.serialization.Schema<
  AudioAnalysisStatus.Raw,
  ElevenLabs.AudioAnalysisStatus
> = audioAnalysisStatus;

export declare namespace AudioAnalysisStatus {
  export type Raw = 'processing' | 'completed' | 'failed';
}
