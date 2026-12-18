import * as core from '../../core';

export const AudioAnalysisStatus = {
  Processing: 'processing',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type AudioAnalysisStatus = (typeof AudioAnalysisStatus)[keyof typeof AudioAnalysisStatus];

export const audioAnalysisStatus: core.serialization.Schema<any, AudioAnalysisStatus> =
  core.serialization.enum_(['processing', 'completed', 'failed']);
