import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { videoSubjectRequest, videoSubjectResponse } from '../../api/types/VideoSubject';

export const VideoSubject: core.serialization.Schema<VideoSubject.Raw, ElevenLabs.VideoSubject> =
  videoSubjectResponse;

export declare namespace VideoSubject {
  export interface Raw {
    name: string;
    description: string;
  }
}
