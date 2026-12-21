import * as core from '../../core';
import { AudioSegment, audioSegment } from './AudioSegment';
import { AudioKeyMoment, audioKeyMoment } from './AudioKeyMoment';

export interface AudioAnalysisResult {
  title: string;
  description: string;
  contentType?: string;
  overallPacing?: string;
  segments?: AudioSegment[];
  keyMoments?: AudioKeyMoment[];
}
/**
 * zurg schema for the AudioAnalysisResult model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioAnalysisResult: core.serialization.Schema<any, AudioAnalysisResult> =
  core.serialization.object({
    title: core.serialization.string(),
    description: core.serialization.string(),
    contentType: core.serialization.property(
      'content_type',
      core.serialization.string().optional(),
    ),
    overallPacing: core.serialization.property(
      'overall_pacing',
      core.serialization.string().optional(),
    ),
    segments: core.serialization.list(core.serialization.lazy(() => audioSegment)).optional(),
    keyMoments: core.serialization.property(
      'key_moments',
      core.serialization.list(core.serialization.lazy(() => audioKeyMoment)).optional(),
    ),
  });
export const audioAnalysisResultResponse = audioAnalysisResult;
export const audioAnalysisResultRequest = audioAnalysisResult;
