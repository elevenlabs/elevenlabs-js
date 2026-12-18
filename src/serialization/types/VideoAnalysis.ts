import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { videoAnalysisRequest, videoAnalysisResponse } from '../../api/types/VideoAnalysis';
import type { VideoAnalysisResult } from './VideoAnalysisResult';
import type { VideoAnalysisStatus } from './VideoAnalysisStatus';

export const VideoAnalysis: core.serialization.Schema<VideoAnalysis.Raw, ElevenLabs.VideoAnalysis> =
  videoAnalysisResponse;

export declare namespace VideoAnalysis {
  export interface Raw {
    status: VideoAnalysisStatus.Raw;
    data: VideoAnalysisResult.Raw | null;
    updated_at_ms?: number | null;
  }
}
