import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { imageAnalysisStatus } from '../../api/types/ImageAnalysisStatus';

export const ImageAnalysisStatus: core.serialization.Schema<
  ImageAnalysisStatus.Raw,
  ElevenLabs.ImageAnalysisStatus
> = imageAnalysisStatus;

export declare namespace ImageAnalysisStatus {
  export type Raw = 'processing' | 'completed' | 'failed';
}
