import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbedSegmentRequest, dubbedSegmentResponse } from '../../api/types/DubbedSegment';
import type { DubbingMediaReference } from './DubbingMediaReference';
import type { SegmentSubtitleFrame } from './SegmentSubtitleFrame';

export const DubbedSegment: core.serialization.Schema<DubbedSegment.Raw, ElevenLabs.DubbedSegment> =
  dubbedSegmentResponse;

export declare namespace DubbedSegment {
  export interface Raw {
    start_time: number;
    end_time: number;
    text: string | null;
    subtitles: SegmentSubtitleFrame.Raw[];
    audio_stale: boolean;
    media_ref: DubbingMediaReference.Raw | null;
  }
}
