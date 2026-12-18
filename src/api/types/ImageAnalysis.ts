import * as core from '../../core';
import { ImageAnalysisStatus, imageAnalysisStatus } from './ImageAnalysisStatus';
import { ImageAnalysisResult, imageAnalysisResult } from './ImageAnalysisResult';

export interface ImageAnalysis {
  status: ImageAnalysisStatus;
  data?: ImageAnalysisResult;
  updatedAtMs?: number;
}
/**
 * zurg schema for the ImageAnalysis model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const imageAnalysis: core.serialization.Schema<any, ImageAnalysis> =
  core.serialization.object({
    status: core.serialization.lazy(() => imageAnalysisStatus),
    data: core.serialization.lazy(() => imageAnalysisResult).optional(),
    updatedAtMs: core.serialization.property(
      'updated_at_ms',
      core.serialization.number().optional(),
    ),
  });
export const imageAnalysisResponse = imageAnalysis;
export const imageAnalysisRequest = imageAnalysis;
