import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  segmentCreatePayloadRequest,
  segmentCreatePayloadResponse,
} from '../../api/types/SegmentCreatePayload';

export const SegmentCreatePayload: core.serialization.Schema<
  SegmentCreatePayload.Raw,
  ElevenLabs.SegmentCreatePayload
> = segmentCreatePayloadResponse;

export declare namespace SegmentCreatePayload {
  export interface Raw {
    start_time: number;
    end_time: number;
    text?: string | null;
    translations?: Record<string, string> | null;
  }
}
