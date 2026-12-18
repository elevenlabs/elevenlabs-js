import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { audioSegmentRequest, audioSegmentResponse } from '../../api/types/AudioSegment';

export const AudioSegment: core.serialization.Schema<AudioSegment.Raw, ElevenLabs.AudioSegment> =
  audioSegmentResponse;

export declare namespace AudioSegment {
  export interface Raw {
    start_ms: number;
    end_ms: number;
    description: string;
    segment_type?: string | null;
    has_speech?: boolean | null;
    has_music?: boolean | null;
    pacing?: string | null;
  }
}
