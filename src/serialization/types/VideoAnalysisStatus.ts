import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { videoAnalysisStatus } from '../../api/types/VideoAnalysisStatus';

export const VideoAnalysisStatus: core.serialization.Schema<
  VideoAnalysisStatus.Raw,
  ElevenLabs.VideoAnalysisStatus
> = videoAnalysisStatus;

export declare namespace VideoAnalysisStatus {
  export type Raw = 'processing' | 'completed' | 'failed';
}
