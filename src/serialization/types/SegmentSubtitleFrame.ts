import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  segmentSubtitleFrameRequest,
  segmentSubtitleFrameResponse,
} from '../../api/types/SegmentSubtitleFrame';

export const SegmentSubtitleFrame: core.serialization.Schema<
  SegmentSubtitleFrame.Raw,
  ElevenLabs.SegmentSubtitleFrame
> = segmentSubtitleFrameResponse;

export declare namespace SegmentSubtitleFrame {
  export interface Raw {
    start_time: number;
    end_time: number;
    lines: string[];
  }
}
