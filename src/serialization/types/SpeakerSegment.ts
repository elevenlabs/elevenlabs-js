import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { speakerSegmentRequest, speakerSegmentResponse } from '../../api/types/SpeakerSegment';
import type { DubbedSegment } from './DubbedSegment';
import type { SegmentSubtitleFrame } from './SegmentSubtitleFrame';

export const SpeakerSegment: core.serialization.Schema<
  SpeakerSegment.Raw,
  ElevenLabs.SpeakerSegment
> = speakerSegmentResponse;

export declare namespace SpeakerSegment {
  export interface Raw {
    id: string;
    start_time: number;
    end_time: number;
    text: string;
    subtitles: SegmentSubtitleFrame.Raw[];
    dubs: Record<string, DubbedSegment.Raw>;
  }
}
