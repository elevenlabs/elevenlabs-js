import * as core from '../../core';

export const ImageAnalysisStatus = {
  Processing: 'processing',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type ImageAnalysisStatus = (typeof ImageAnalysisStatus)[keyof typeof ImageAnalysisStatus];

export const imageAnalysisStatus: core.serialization.Schema<any, ImageAnalysisStatus> =
  core.serialization.enum_(['processing', 'completed', 'failed']);
