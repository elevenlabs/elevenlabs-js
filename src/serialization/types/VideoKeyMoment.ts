import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { videoKeyMomentRequest, videoKeyMomentResponse } from '../../api/types/VideoKeyMoment';

export const VideoKeyMoment: core.serialization.Schema<
  VideoKeyMoment.Raw,
  ElevenLabs.VideoKeyMoment
> = videoKeyMomentResponse;

export declare namespace VideoKeyMoment {
  export interface Raw {
    timestamp_ms: number;
    type: string;
    description: string;
  }
}
