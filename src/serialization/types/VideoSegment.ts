import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { videoSegmentRequest, videoSegmentResponse } from '../../api/types/VideoSegment';

export const VideoSegment: core.serialization.Schema<VideoSegment.Raw, ElevenLabs.VideoSegment> =
  videoSegmentResponse;

export declare namespace VideoSegment {
  export interface Raw {
    start_ms: number;
    end_ms: number;
    description: string;
    subjects?: string[] | null;
    shot_type?: string | null;
    camera_movement?: string | null;
    transition_in?: string | null;
    has_speech?: boolean | null;
    has_music?: boolean | null;
    pacing?: string | null;
  }
}
