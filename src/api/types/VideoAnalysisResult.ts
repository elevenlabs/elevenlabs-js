import * as core from '../../core';
import { VideoSubject, videoSubject } from './VideoSubject';
import { VideoSegment, videoSegment } from './VideoSegment';
import { VideoKeyMoment, videoKeyMoment } from './VideoKeyMoment';

export interface VideoAnalysisResult {
  title: string;
  description: string;
  contentType?: string;
  overallPacing?: string;
  subjects?: VideoSubject[];
  segments?: VideoSegment[];
  keyMoments?: VideoKeyMoment[];
}
/**
 * zurg schema for the VideoAnalysisResult model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const videoAnalysisResult: core.serialization.Schema<any, VideoAnalysisResult> =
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
    subjects: core.serialization.list(core.serialization.lazy(() => videoSubject)).optional(),
    segments: core.serialization.list(core.serialization.lazy(() => videoSegment)).optional(),
    keyMoments: core.serialization.property(
      'key_moments',
      core.serialization.list(core.serialization.lazy(() => videoKeyMoment)).optional(),
    ),
  });
export const videoAnalysisResultResponse = videoAnalysisResult;
export const videoAnalysisResultRequest = videoAnalysisResult;
