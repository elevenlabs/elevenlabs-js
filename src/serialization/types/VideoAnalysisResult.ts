import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  videoAnalysisResultRequest,
  videoAnalysisResultResponse,
} from '../../api/types/VideoAnalysisResult';
import type { VideoKeyMoment } from './VideoKeyMoment';
import type { VideoSegment } from './VideoSegment';
import type { VideoSubject } from './VideoSubject';

export const VideoAnalysisResult: core.serialization.Schema<
  VideoAnalysisResult.Raw,
  ElevenLabs.VideoAnalysisResult
> = videoAnalysisResultResponse;

export declare namespace VideoAnalysisResult {
  export interface Raw {
    title: string;
    description: string;
    content_type?: string | null;
    overall_pacing?: string | null;
    subjects?: VideoSubject.Raw[] | null;
    segments?: VideoSegment.Raw[] | null;
    key_moments?: VideoKeyMoment.Raw[] | null;
  }
}
