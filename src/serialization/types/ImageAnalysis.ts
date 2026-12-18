import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { imageAnalysisRequest, imageAnalysisResponse } from '../../api/types/ImageAnalysis';
import type { ImageAnalysisResult } from './ImageAnalysisResult';
import type { ImageAnalysisStatus } from './ImageAnalysisStatus';

export const ImageAnalysis: core.serialization.Schema<ImageAnalysis.Raw, ElevenLabs.ImageAnalysis> =
  imageAnalysisResponse;

export declare namespace ImageAnalysis {
  export interface Raw {
    status: ImageAnalysisStatus.Raw;
    data: ImageAnalysisResult.Raw | null;
    updated_at_ms?: number | null;
  }
}
