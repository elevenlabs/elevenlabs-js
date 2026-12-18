import * as core from '../../core';

export const VideoAnalysisStatus = {
  Processing: 'processing',
  Completed: 'completed',
  Failed: 'failed',
} as const;

export type VideoAnalysisStatus = (typeof VideoAnalysisStatus)[keyof typeof VideoAnalysisStatus];

export const videoAnalysisStatus: core.serialization.Schema<any, VideoAnalysisStatus> =
  core.serialization.enum_(['processing', 'completed', 'failed']);
