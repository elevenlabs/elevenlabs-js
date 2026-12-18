import * as core from '../../core';
import { VideoAnalysisStatus, videoAnalysisStatus } from './VideoAnalysisStatus';
import { VideoAnalysisResult, videoAnalysisResult } from './VideoAnalysisResult';

export interface VideoAnalysis {
  status: VideoAnalysisStatus;
  data?: VideoAnalysisResult;
  updatedAtMs?: number;
}
/**
 * zurg schema for the VideoAnalysis model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const videoAnalysis: core.serialization.Schema<any, VideoAnalysis> =
  core.serialization.object({
    status: core.serialization.lazy(() => videoAnalysisStatus),
    data: core.serialization.lazy(() => videoAnalysisResult).optional(),
    updatedAtMs: core.serialization.property(
      'updated_at_ms',
      core.serialization.number().optional(),
    ),
  });
export const videoAnalysisResponse = videoAnalysis;
export const videoAnalysisRequest = videoAnalysis;
