import * as core from '../../core';
import { AudioAnalysisStatus, audioAnalysisStatus } from './AudioAnalysisStatus';
import { AudioAnalysisResult, audioAnalysisResult } from './AudioAnalysisResult';

export interface AudioAnalysis {
  status: AudioAnalysisStatus;
  data?: AudioAnalysisResult;
  updatedAtMs?: number;
}
/**
 * zurg schema for the AudioAnalysis model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioAnalysis: core.serialization.Schema<any, AudioAnalysis> =
  core.serialization.object({
    status: core.serialization.lazy(() => audioAnalysisStatus),
    data: core.serialization.lazy(() => audioAnalysisResult).optional(),
    updatedAtMs: core.serialization.property(
      'updated_at_ms',
      core.serialization.number().optional(),
    ),
  });
export const audioAnalysisResponse = audioAnalysis;
export const audioAnalysisRequest = audioAnalysis;
